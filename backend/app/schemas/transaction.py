from pydantic import BaseModel, Field


class TransactionCreate(BaseModel):
    title: str
    amount: float = Field(gt=0)
    category: str
    transaction_type: str
    user_id: int

class TransactionUpdate(BaseModel):
    title: str
    amount: float = Field(gt=0)
    category: str
    transaction_type: str