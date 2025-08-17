import{test,expect} from '@playwright/test';
import CommonAction from '../commonAction.js';
  
export default class Checkboxes {
    constructor (page) {
        this.actions = new CommonAction(page);
    }
    async navigateToCheckboxesPage() {
        await this.actions.navigateto('https://the-internet.herokuapp.com/checkboxes');
        await this.actions.waitForPageLoad();

    }
    async clickCheckbox() {
  
        // Click on the first checkbox and uncheck the second one
        await this.actions.check('input[type="checkbox"]:nth-of-type(1)');
        await this.actions.uncheck('input[type="checkbox"]:nth-of-type(2)');
    }
    
}