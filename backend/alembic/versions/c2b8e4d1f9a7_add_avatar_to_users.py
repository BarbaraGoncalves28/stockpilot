"""add avatar to users

Revision ID: c2b8e4d1f9a7
Revises: 3403c7ed9eb5
Create Date: 2026-12-19 18:00:00.000000

"""
from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision: str = "c2b8e4d1f9a7"
down_revision: Union[str, Sequence[str], None] = "3403c7ed9eb5"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column(
        "users",
        sa.Column("avatar_url", sa.Text(), nullable=True),
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column("users", "avatar_url")
