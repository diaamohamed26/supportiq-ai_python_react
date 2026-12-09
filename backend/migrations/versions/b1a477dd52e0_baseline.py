"""Baseline for the existing SupportIQ database."""

revision = "b1a477dd52e0"
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    # Existing users table and vector extension are already present.
    pass


def downgrade():
    # Preserve the existing database schema.
    pass
