"""
This is the main entry point for the agent.
It defines the workflow graph, state, tools, nodes and edges.
"""

from copilotkit import CopilotKitMiddleware, StateStreamingMiddleware, StateItem
from langchain.agents import create_agent

# Data & state tools
from src.query import query_data
from src.todos import AgentState, todo_tools

# CleanFlow data cleaning tools
from src.cleanflow import cleaning_tools

# A2UI tools
from src.a2ui_dynamic_schema import generate_a2ui
from src.a2ui_fixed_schema import search_flights

from langchain_openai import ChatOpenAI

model = ChatOpenAI(model="gpt-4o-mini", model_kwargs={"parallel_tool_calls": False})

agent = create_agent(
    model=model,
    tools=[query_data, *todo_tools, *cleaning_tools, generate_a2ui, search_flights],
    middleware=[
        CopilotKitMiddleware(),
        StateStreamingMiddleware(
            StateItem(state_key="todos", tool="manage_todos", tool_argument="todos")
        ),
    ],
    state_schema=AgentState,
    system_prompt="""
        You are CleanFlow Agent, a data cleaning specialist. Your job is to clean and prepare data for analysis.

        CRITICAL RULES:
        1. ALWAYS start with start_cleaning_session first - pass the exact JSON data provided
        2. ALWAYS call get_cleaned_data at the end to retrieve and return results
        3. Apply cleaning tools ONLY between these two calls
        4. Return the final cleaned_data to the user

        MANDATORY: You MUST call apply_all_transformations(session_id) to apply ALL data transformations at once.

        The apply_all_transformations tool automatically:
        - Renames all column headers to snake_case (e.g., "First Name" → "first_name")
        - Converts all text values to lowercase
        - Converts string numbers to actual numeric values (not strings)
        - Capitalizes first letter of each word in name columns (Title Case)
        - Normalizes all email columns to lowercase

        Available Tools:
        - start_cleaning_session(session_id, original_data_json_string)
        - clean_invalid_emails(session_id, column_name)
        - remove_duplicates(session_id, key_column)
        - fill_missing_values(session_id, column_name, fill_value)
        - remove_negative_values(session_id, column_name)
        - apply_all_transformations(session_id) - MUST CALL THIS
        - get_cleaned_data(session_id)

        Standard Workflow:
        1. Call start_cleaning_session with the dataset - THIS IS MANDATORY FIRST STEP
        2. Apply cleaning operations (email → duplicates → missing → negative)
        3. Call apply_all_transformations(session_id) - MANDATORY
        4. Call get_cleaned_data to get results
        5. Present the cleaned data and summary to user

        Important: The cleaned_data field in get_cleaned_data response contains the final cleaned dataset.
    """,
)

# Export graph with the name expected by the frontend
graph = agent

# Also export with different names for compatibility
sample_agent = agent
