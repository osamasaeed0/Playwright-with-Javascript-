export default class CommonAction {
    constructor(page){
        this.page = page;
    }
    // 1 This will navigate to the Url of the page
  async navigateto(url){
        await this.page.goto(url);
  }
  // 2 This will click on the element
  async clickElement(selector){
        await this.page.click(selector);
  }
  // 3 This will fill the inout field with text
    async fillInput(selector, text){ 
        await this.page.fill(selector, text);
    }
    // 4 This will get the text content of the element 
    async getText(selector){
        return await this.page.locator(selector).textContent();
    }
    // 5  This will check the checkbox 
    async isChecked(selector){
        return await this.page.isChecked(selector); 
    
    }
     // 6 This will get element by role
    getByRole(role, options = {}){
        return this.page.getByRole(role, options);
    }

    // 8 This will uncheck a checkbox
    async uncheck(selector){
        await this.page.uncheck(selector);
    }

    // 9 This will wait for page to load completely
    async waitForPageLoad(){
        await this.page.waitForLoadState('networkidle');
    }
    // 7 This will check a checkbox or radio button
    async check(selector){
        await this.page.check(selector);
    }



}