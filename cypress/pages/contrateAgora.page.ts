export class ContrateAgoraPage {
    private selectors = {
        gestaoBeneficiosButton: "input#beneficios",
        proximoButton: "button#submitprodutoideal",
    };

    clickBeneficios() {
        cy.get(this.selectors.gestaoBeneficiosButton)
            .should("be.visible")
            .click();
        return this;
    }

    submit() {
        cy.get(this.selectors.proximoButton)
            .should("be.enabled")
            .click();
        return this;
    }
}
