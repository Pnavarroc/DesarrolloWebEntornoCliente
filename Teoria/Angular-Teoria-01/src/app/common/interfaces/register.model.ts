export interface RegisterModel{
  fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
  address: ShippingAddress;
  acceptTerms: boolean;
}


export interface ShippingAddress{
  street: string;
  city: string;
  postalCode: string;
  country: string;
}
