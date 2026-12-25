// Google checks the token, so a made-up or expired one fails here.
const isSignedIn = async (idToken: string) => {
  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
      cache: 'no-store',
    }
  );
  return response.ok;
};

// shortcut: no limit per user; add one before putting a key on a public site
export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json({ error: 'Recipes are switched off' }, { status: 503 });
  }

  const idToken = request.headers.get('Authorization')?.replace('Bearer ', '');
  if (!idToken || !(await isSignedIn(idToken))) {
    return Response.json({ error: 'Not signed in' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const ingredients: unknown = body?.ingredients;
  if (!Array.isArray(ingredients) || !ingredients.every((name) => typeof name === 'string')) {
    return Response.json({ error: 'ingredients must be a list of names' }, { status: 400 });
  }
  const list = ingredients.join(', ').slice(0, 2000);

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'You are a helpful assistant that generates recipes based on available ingredients.' },
        { role: 'user', content: `I have the following ingredients in my inventory: ${list}. Please suggest a recipe using these ingredients.` },
      ],
      max_tokens: 1024,
      temperature: 0.7,
    }),
  });
  if (!response.ok) {
    console.error('OpenAI answered', response.status);
    return Response.json({ error: 'No recipe came back' }, { status: 502 });
  }

  const data = await response.json();
  return Response.json({ recipe: data.choices[0].message.content.trim() });
}
