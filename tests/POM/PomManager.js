import Checkboxes from "./Checkboxes.js";
import LoginPage from "./Login";
import Securepage from "./Secure.js";

export default class PomManager {
    constructor(page) {
        this.page = page;
        // Initialize the LoginPage with the current page context
        this.loginPage = new LoginPage(page);
        this.securePage = new Securepage(page);
        this.checkboxesPage = new Checkboxes (page);
    }  
}