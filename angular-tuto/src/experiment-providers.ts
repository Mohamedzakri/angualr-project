import { InjectionToken } from "@angular/core";

class UserServiceMock{}
class UserService {}
export const API_URL = new InjectionToken<string>('API_URL');
providers:[
    {
        provide: UserService,
        useFactory: () =>{          
            return [{id: 1, name: 'steven'},{id:2, name: 'max'},{id:3, name: 'mike'}]
        }
    }
]

providers:[
    {
        provide: UserService, useClass: UserServiceMock
    }
]
providers: [
  { provide: API_URL, useValue: 'https://api.myapp.com' }
]
