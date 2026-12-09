from alembic import op

revision = "0001_enable_pgvector"
down_revision = "b1a477dd52e0"
branch_labels = None
depends_on = None


def upgrade():
    op.execute("CREATE EXTENSION IF NOT EXISTS vector")


def downgrade():
    # Keep the extension to avoid breaking other database dependencies.
    pass