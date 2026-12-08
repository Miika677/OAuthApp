from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.api.api_models import WordOutAdmin
from backend.auth.services import get_current_user_id
from backend.constants.errors import ErrorCodes
from backend.db.db import start_session
from backend.word.services import get_all_words_service

router = APIRouter()

@router.get("/admin/words", response_model=list[WordOutAdmin])
def get_all_words(user_id : int = Depends(get_current_user_id), db: Session = Depends(start_session)):
    if user_id != 1:
        raise HTTPException(
            status_code=403,
            detail={"error_code": ErrorCodes.ADMIN_REQUIRED, "message": "Admin required"},
)
    else:
        return get_all_words_service(db)