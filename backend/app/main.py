from fastapi import APIRouter, FastAPI, Depends, status, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.user import User
from app.models.transaction import Transaction
from app.schemas.transaction import TransactionCreate, TransactionUpdate
from app.schemas.auth import GoogleLoginRequest, TokenResponse, UserResponse
from app.services.google_auth import verify_google_token
from app.core.security import create_access_token
from app.core.security import verify_access_token


security = HTTPBearer()
router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)




@router.post("/google", response_model=TokenResponse)
def google_login(
    request: GoogleLoginRequest,
    db: Session = Depends(get_db)
):
    # 1. Verify Google ID token
    google_user = verify_google_token(request.id_token)

    if not google_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid Google authentication"
        )

    google_sub = google_user.get("sub")
    email = google_user.get("email")
    name = google_user.get("name") or (
        email.split("@")[0] if email else "User"
    )

    if not google_sub or not email:
        raise HTTPException(
            status_code=401,
            detail="Google account information is incomplete"
        )

    # 2. Find existing user by Google account ID
    user = (
        db.query(User)
        .filter(User.google_sub == google_sub)
        .first()
    )

    # 3. If not found, check email
    if user is None:
        user = (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

        if user:
            if user.google_sub and user.google_sub != google_sub:
                raise HTTPException(
                    status_code=409,
                    detail="This email is linked to another Google account"
                )

            user.google_sub = google_sub
            user.name = name

        else:
            user = User(
                name=name,
                email=email,
                google_sub=google_sub
            )
            db.add(user)

        try:
            db.commit()
            db.refresh(user)
        except Exception:
            db.rollback()
            raise HTTPException(
                status_code=500,
                detail="Failed to save user"
            )

    # 4. Generate MoneyPlanner JWT
    access_token = create_access_token(user.id)

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    }


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/google", response_model=TokenResponse)
def google_login(
    request: GoogleLoginRequest,
    db: Session = Depends(get_db)
):
    # 1. Verify Google ID token
    google_user = verify_google_token(request.id_token)

    if not google_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid Google authentication"
        )

    google_sub = google_user.get("sub")
    email = google_user.get("email")
    name = google_user.get("name") or (
        email.split("@")[0] if email else "User"
    )

    if not google_sub or not email:
        raise HTTPException(
            status_code=401,
            detail="Google account information is incomplete"
        )

    # 2. Find user using Google's unique account ID
    user = (
        db.query(User)
        .filter(User.google_sub == google_sub)
        .first()
    )

    # 3. If not found, check whether this email already exists
    if user is None:
        user = (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

        if user:
            # Prevent linking a different Google account
            if user.google_sub and user.google_sub != google_sub:
                raise HTTPException(
                    status_code=409,
                    detail="This email is linked to another Google account"
                )

            user.google_sub = google_sub
            user.name = name

        else:
            # 4. Create a new user
            user = User(
                name=name,
                email=email,
                google_sub=google_sub
            )
            db.add(user)

        try:
            db.commit()
            db.refresh(user)
        except Exception:
            db.rollback()
            raise HTTPException(
                status_code=500,
                detail="Failed to save user"
            )

    # 5. Generate MoneyPlanner JWT
    access_token = create_access_token(user.id)

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    }


app = FastAPI(
    title="MoneyPlanner API",
    description="Backend API for MoneyPlanner",
    version="1.0.0"
)

@app.get("/auth/me", response_model=UserResponse)
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    token = credentials.credentials

    user_id = verify_access_token(token)

    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user


@app.post("/auth/google", response_model=TokenResponse)
def google_login(
    request: GoogleLoginRequest,
    db: Session = Depends(get_db)
):
    google_user = verify_google_token(request.id_token)

    if not google_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid Google authentication"
        )

    google_sub = google_user.get("sub")
    email = google_user.get("email")
    name = google_user.get("name") or email.split("@")[0]

    if not google_sub or not email:
        raise HTTPException(
            status_code=401,
            detail="Incomplete Google account information"
        )

    user = (
        db.query(User)
        .filter(User.google_sub == google_sub)
        .first()
    )

    if user is None:
        user = (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

        if user:
            if user.google_sub and user.google_sub != google_sub:
                raise HTTPException(
                    status_code=409,
                    detail="Email linked to another Google account"
                )

            user.google_sub = google_sub
            user.name = name
        else:
            user = User(
                name=name,
                email=email,
                google_sub=google_sub
            )
            db.add(user)

        try:
            db.commit()
            db.refresh(user)
        except Exception:
            db.rollback()
            raise HTTPException(
                status_code=500,
                detail="Failed to save user"
            )

    access_token = create_access_token(user.id)

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    }


@app.get("/")
def home():
    return {"message": "Welcome to MoneyPlanner API"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}


# CREATE TRANSACTION
@app.post("/transactions", status_code=status.HTTP_201_CREATED)
def create_transaction(
    transaction_data: TransactionCreate,
    db: Session = Depends(get_db)
):
    new_transaction = Transaction(
        user_id=transaction_data.user_id,
        title=transaction_data.title,
        amount=transaction_data.amount,
        category=transaction_data.category,
        transaction_type=transaction_data.transaction_type
    )

    db.add(new_transaction)

    try:
        db.commit()
        db.refresh(new_transaction)
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Failed to create transaction"
        )

    return {
        "message": "Transaction created successfully",
        "data": {
            "id": new_transaction.id,
            "title": new_transaction.title,
            "amount": float(new_transaction.amount),
            "category": new_transaction.category,
            "transaction_type": new_transaction.transaction_type,
            "user_id": new_transaction.user_id
        }
    }


# READ TRANSACTIONS
@app.get("/transactions/{user_id}")
def get_transactions(
    user_id: int,
    db: Session = Depends(get_db)
):
    transactions = (
        db.query(Transaction)
        .filter(Transaction.user_id == user_id)
        .all()
    )

    return {
        "count": len(transactions),
        "data": [
            {
                "id": t.id,
                "title": t.title,
                "amount": float(t.amount),
                "category": t.category,
                "transaction_type": t.transaction_type,
                "user_id": t.user_id
            }
            for t in transactions
        ]
    }


# UPDATE TRANSACTION
@app.put("/transactions/{transaction_id}")
def update_transaction(
    transaction_id: int,
    user_id: int,
    transaction_data: TransactionUpdate,
    db: Session = Depends(get_db)
):
    transaction = (
        db.query(Transaction)
        .filter(
            Transaction.id == transaction_id,
            Transaction.user_id == user_id
        )
        .first()
    )

    if transaction is None:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    transaction.title = transaction_data.title
    transaction.amount = transaction_data.amount
    transaction.category = transaction_data.category
    transaction.transaction_type = transaction_data.transaction_type

    db.commit()
    db.refresh(transaction)

    return {
        "message": "Transaction updated successfully",
        "data": {
            "id": transaction.id,
            "title": transaction.title,
            "amount": float(transaction.amount),
            "category": transaction.category,
            "transaction_type": transaction.transaction_type,
            "user_id": transaction.user_id
        }
    }


# DELETE TRANSACTION
@app.delete("/transactions/{transaction_id}")
def delete_transaction(
    transaction_id: int,
    user_id: int,
    db: Session = Depends(get_db)
):
    transaction = (
        db.query(Transaction)
        .filter(
            Transaction.id == transaction_id,
            Transaction.user_id == user_id
        )
        .first()
    )

    if transaction is None:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    db.delete(transaction)

    try:
        db.commit()
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Failed to delete transaction"
        )

    return {
        "message": "Transaction deleted successfully"
    }
