from app.repositories.customer_repository import CustomerRepository


class CustomerService:
    def __init__(self, db):
        self.repository = CustomerRepository(db)

    def get_dashboard(self, customer_id: int):
        return self.repository.dashboard(customer_id)

    def get_tickets(self, customer_id: int):
        return self.repository.list_tickets(customer_id)

    def get_ticket(self, customer_id: int, ticket_id: int):
        return self.repository.get_ticket(customer_id, ticket_id)

    def create_ticket(self, customer_id: int, data):
        return self.repository.create_ticket(customer_id, data)
