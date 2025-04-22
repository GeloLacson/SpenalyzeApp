export class CreateModel {
    strEmail?: string;    
    strUsername?: string;
    strPassword?: string;
    strFirstName?: string;
    strLastName?: string;

    constructor(values?: CreateModel) {
		Object.assign(this, values || {});
	}
}

export type userDto = {
  guiUserId?: string;
  strEmail?: string;    
  strUsername?: string;
  strPassword?: string;
  strFirstName?: string;
  strLastName?: string;
}

