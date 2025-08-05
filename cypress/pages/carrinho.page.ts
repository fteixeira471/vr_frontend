import { formatToBRL } from "@utils/currency.utils";

const LOJA_URL = Cypress.env("LOJA_URL");

export class CarrinhoPage {
    private selectors = {
        qtdMultiInput: "input#produto-207-quantidade",
        MobilidadeButton: "[data-testid=selecionar-produto-262]",
        mobilidadeValorInput: "input#produto-mobilidade-valor",
        seguirContratacaoButton: "[data-testid=spe-button]",

        cartNomeProduto: "div.product-row--cart > :nth-child(1)",
        cartQtdProduto: "div.product-row--cart > :nth-child(2)",
        cartValorUnitarioProduto: "div.product-row--cart > :nth-child(3)",
        cartSubtotal: "div.subtotal-row",
        cartValorTotal: ".order-summary-total-value",
    };

    addMobilidade() {
        cy.origin(
            LOJA_URL,
            { args: { selectors: this.selectors } },
            ({ selectors }) => {
                cy.get(selectors.MobilidadeButton).should("be.enabled").click();
            }
        );
    }

    fillQtdMulti(quantidade: number) {
        cy.origin(
            LOJA_URL,
            { args: { selectors: this.selectors, quantidade: quantidade } },
            ({ selectors, quantidade }) => {
                cy.get(selectors.qtdMultiInput)
                    .should("be.enabled")
                    .clear();
                cy.get(selectors.qtdMultiInput)
                    .type(quantidade.toString());
            }
        );
    }

    fillMobilidadeValor(valor: number) {
        cy.origin(
            LOJA_URL,
            { args: { selectors: this.selectors, valor: valor } },
            ({ selectors, valor }) => {
                cy.get(selectors.mobilidadeValorInput)
                    .should("be.enabled")
                    .clear();
                cy.get(selectors.mobilidadeValorInput)
                    .type(valor.toString());
            }
        );
    }

    validateCart(productName: string, quantidade: number, valor: number) {
        const formattedValor = formatToBRL(valor);
        const formattedSubtotal = formatToBRL(quantidade * valor);

        cy.origin(
            LOJA_URL,
            {
                args: {
                    selectors: this.selectors,
                    productName,
                    quantidade,
                    formattedValor,
                    formattedSubtotal,
                },
            },
            ({
                selectors,
                productName,
                quantidade,
                formattedValor,
                formattedSubtotal,
            }) => {
                cy.get(selectors.seguirContratacaoButton).should("be.enabled");

                cy.get(selectors.cartNomeProduto)
                    .should("be.visible")
                    .should("contain.text", productName);

                cy.get(selectors.cartQtdProduto)
                    .should("be.visible")
                    .should("contain.text", quantidade.toString());

                cy.get(selectors.cartValorUnitarioProduto)
                    .should("be.visible")
                    .should("contain.text", formattedValor);

                cy.get(selectors.cartSubtotal)
                    .should("be.visible")
                    .should("contain.text", formattedSubtotal);

                cy.get(selectors.cartValorTotal)
                    .should("be.visible")
                    .should("contain.text", formattedSubtotal);
            }
        );
    }
}
