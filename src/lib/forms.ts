export type AppointmentPayload = {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  language: string;
  department: string;
  doctor: string;
  preferredDate: string;
  preferredTime: string;
  visitType: string;
  notes: string;
  consent: boolean;
};

export type ContactPayload = {
  fullName: string;
  phone: string;
  email: string;
  inquiryType: string;
  message: string;
};

export type CallbackPayload = {
  fullName: string;
  phone: string;
  topic: string;
};

export function validateAppointment(payload: AppointmentPayload) {
  return (
    payload.fullName.trim().length > 1 &&
    payload.phone.trim().length > 5 &&
    payload.department.trim().length > 1 &&
    payload.preferredDate.trim().length > 1
  );
}

export function validateContact(payload: ContactPayload) {
  return (
    payload.fullName.trim().length > 1 &&
    payload.phone.trim().length > 5 &&
    payload.message.trim().length > 10
  );
}

export function validateCallback(payload: CallbackPayload) {
  return payload.fullName.trim().length > 1 && payload.phone.trim().length > 5;
}
