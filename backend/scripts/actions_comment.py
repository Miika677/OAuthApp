import os
from dotenv import load_dotenv

load_dotenv()

required = ["DB_USER", "DB_PASSWORD", "DB_NAME", "DB_HOST", "DB_PORT"]
missing = [k for k in required if not os.getenv(k)]
if missing:
    raise RuntimeError(f"Missing env vars: {', '.join(missing)}")

from backend.db.db import start_session
from backend.comments.services import create_comments_service


def main() -> None:
    db_gen = start_session()
    db = next(db_gen)
    try:
        create_comments_service("just testing!", 1, db)
        db.commit()
        print("Created comment")
    except Exception:
        db.rollback()
        raise
    finally:
        db_gen.close()

if __name__ == "__main__":
    main()