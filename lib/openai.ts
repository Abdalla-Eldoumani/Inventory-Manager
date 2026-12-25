import axios from 'axios';
import toast from 'react-hot-toast';
import { auth } from '@/lib/firebase';

export const generateRecipe = async (ingredients: string[]): Promise<string | null> => {
  try {
    const idToken = await auth.currentUser?.getIdToken();
    const response = await axios.post(
      '/api/recipe',
      { ingredients },
      { headers: { 'Authorization': `Bearer ${idToken}` } }
    );

    toast.success('Recipe generated successfully!');
    return response.data.recipe;
  } catch (error) {
    toast.error('Error generating recipe. Please try again.');
    console.error('Error generating recipe', error);
    return null;
  }
};
