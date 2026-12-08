
from fastapi import FastAPI, Depends, status, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.user import User
from app.models.transaction import Transaction
from app.schemas.transaction import TransactionCreate, TransactionUpdate

app = FastAPI(
    title="MoneyPlanner API",
    description="Backend API for MoneyPlanner",
    version="1.0.0"
)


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
