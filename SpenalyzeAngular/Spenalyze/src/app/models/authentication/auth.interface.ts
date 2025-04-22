export interface loginDto {
  strUsername: string;
  strPassword: string;
}

export class authDto {
  strUsername?: string;
  strToken?: string;
  strFirstname?: string;
  strLastname?: string;
  guiUserId?: string;

  constructor(values?: authDto) {
    Object.assign(this, values || {});
  }
}
