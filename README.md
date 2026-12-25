# Inventory Manager

A pantry tracker I made in August 2024 with Next.js and Firebase. You sign in, add what you've got and how much of it, and it can ask GPT-4 for a recipe that uses it.

You can search the list, change an amount or take something off it. Adding something that's already there tops up the amount.

The recipe button needs an OpenAI key on the server, in `OPENAI_API_KEY`. Without one it says recipes are switched off.
