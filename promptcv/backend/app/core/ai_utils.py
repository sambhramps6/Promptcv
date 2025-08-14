import openai
from app.core.config import settings

openai.api_key = settings.OPENAI_API_KEY

def select_model(task: str):
    return "gpt-3.5-turbo" if task in ["spell_check", "grammar", "rephrase"] else "gpt-4"

def generate_resume(messages, model):
    return openai.ChatCompletion.create(
        model=model,
        messages=messages
    )
