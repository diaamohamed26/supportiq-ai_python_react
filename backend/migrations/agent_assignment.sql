ALTER TABLE tickets
ADD COLUMN IF NOT EXISTS assigned_agent_id INTEGER
REFERENCES users(id) ON DELETE SET NULL;

ALTER TABLE conversations
ADD COLUMN IF NOT EXISTS assigned_agent_id INTEGER
REFERENCES users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS ix_tickets_assigned_agent_id
ON tickets(assigned_agent_id);

CREATE INDEX IF NOT EXISTS ix_conversations_assigned_agent_id
ON conversations(assigned_agent_id);
