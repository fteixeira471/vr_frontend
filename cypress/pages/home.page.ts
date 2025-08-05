export class HomePage {
    private selectors = {
        compreOnlineLink: "div.block-ecovr-headercta-wrapper a.no-image",
    };

    visit() {
        cy.visit("/");
        return this;
    }

    clickCompreOnline() {
        cy.get(this.selectors.compreOnlineLink)
            .should("be.visible")
            .click();
        return this;
    }
}
