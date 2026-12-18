import os
import psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv

# Parse a .env file and then load all the variables found as environment variables
load_dotenv()


def connection():
    return psycopg.connect(os.environ["SUPABASE_DB_URL"], row_factory=dict_row)


# Connections open and close automatically per request
def get_db():
    with connection() as conn:
        yield conn
