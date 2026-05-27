class UserService {
    currentUser: string | null = null;
}

class ProductListComponent {
    constructor(private userService: UserService) {
    }
    login() {
        //this.userService.currentUser = 'Alice';
        console.log('current user is =>', this.userService.currentUser)
    }
}

class NavbarComponent {
    //private userService = new UserService();

    constructor(private userService: UserService) {
        //userService.currentUser = 'Alice'
    }

    getCurrentUser() {
        return this.userService.currentUser;
    }
}

const userService = new UserService();
userService.currentUser = 'James'
const product = new ProductListComponent(userService);
const navbar = new NavbarComponent(userService);

product.login();
console.log(navbar.getCurrentUser());