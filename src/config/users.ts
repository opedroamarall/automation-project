const password = process.env.TEST_USER_PASSWORD;

if (!password) {
  throw new Error(
    'A variável TEST_USER_PASSWORD não foi configurada no arquivo .env',
  );
}

export const TEST_USER = {
  title: 'Mr',
  firstName: 'Pedro',
  lastName: 'Amaral',
  password,

  birthDate: '14',
  birthMonth: '4',
  birthYear: '1998',

  company: 'Accenture',
  address1: 'Avenida B, 26',
  address2: 'Rua da Moeda, 27',
  country: 'India',
  zipcode: '123456',
  state: 'Rio de Janeiro',
  city: 'Macaé',
  mobileNumber: '81988998899',

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  },
};