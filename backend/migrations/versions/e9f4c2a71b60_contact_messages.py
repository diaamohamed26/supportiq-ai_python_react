"""Create contact messages table."""

from alembic import op
import sqlalchemy as sa


revision = "e9f4c2a71b60"
down_revision = "d4e7a91c2b60"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "contact_messages",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("name", sa.String(150), nullable=False),
        sa.Column("email", sa.String(255), nullable=False),
        sa.Column("phone", sa.String(30), nullable=True),
        sa.Column("subject", sa.String(200), nullable=False),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column(
            "status",
            sa.String(30),
            nullable=False,
            server_default="new",
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
    )

    op.create_index(
        "ix_contact_messages_id",
        "contact_messages",
        ["id"],
    )

    op.create_index(
        "ix_contact_messages_email",
        "contact_messages",
        ["email"],
    )

    op.create_index(
        "ix_contact_messages_status",
        "contact_messages",
        ["status"],
    )


def downgrade():
    op.drop_index(
        "ix_contact_messages_status",
        table_name="contact_messages",
    )
    op.drop_index(
        "ix_contact_messages_email",
        table_name="contact_messages",
    )
    op.drop_index(
        "ix_contact_messages_id",
        table_name="contact_messages",
    )
    op.drop_table("contact_messages")
