export interface IBookings {
  id: string;
  event_id: string;
  attendee_id: string;
  tickets_booked: number;
  total_price: number;
  status: string;
  created_at?: string;
  updated_at?: string;
}
