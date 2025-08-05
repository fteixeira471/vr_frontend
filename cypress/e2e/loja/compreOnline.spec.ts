import { HomePage } from "@pages/home.page";
import { ContrateAgoraPage } from "@pages/contrateAgora.page";
import { CarrinhoPage } from "@pages/carrinho.page";
import {
    getRandomQuantity,
    getRandomCreditValue,
    formatToBRL,
} from "@utils/currency.utils";

import { setupApiIntercepts, waitForAllApiRequests } from "@utils/api.utils";

describe("Compre Online", () => {
    beforeEach(() => {
        setupApiIntercepts([
            {
                url: `${Cypress.env(
                    "BFF_URL"
                )}/configuracoes/emissores-loja/VRPAT`,
                alias: "vrEmissores",
            },
            {
                url: `${Cypress.env("BFF_URL")}/faqs/categorias`,
                alias: "vrFaqsCategorias",
            },
            {
                url: `${Cypress.env("BFF_URL")}/faqs/artigos?**`,
                alias: "vrFaqArtigos",
            },
            {
                url: `${Cypress.env(
                    "BFF_URL"
                )}/configuracoes/emissores-loja/VRPAT/canais-loja/default`,
                alias: "vrCanaisLojaDefault",
            },
            {
                url: `${Cypress.env(
                    "BFF_URL"
                )}/configuracoes/emissores-loja/VRPAT/canais-loja/default/produtos-loja`,
                alias: "vrProdutosLoja",
            },
            {
                url: `${Cypress.env(
                    "BFF_URL"
                )}/configuracoes/emissores-loja/VRPAT/produtos-sazonais-loja`,
                alias: "vrProdutosSazonaisLoja",
            },
            {
                url: `${Cypress.env(
                    "BFF_URL"
                )}/configuracoes/emissores-loja/VRPAT/modalidades-loja?**`,
                alias: "vrModalidadesLoja",
            },
        ]);
    });

    it("Adicionar produto Auto (Mobilidade) ao carrinho com sucesso", () => {
        const homePage = new HomePage();

        cy.log("Acessar a página inicial e clicar em Compre Online");
        homePage.visit().clickCompreOnline();

        const contrateAgoraPage = new ContrateAgoraPage();
        cy.log(
            "Na página 'Contrate Agora', clicar em <Gestão de Benefícios> e depois em <Próximo>"
        );
        contrateAgoraPage.clickBeneficios().submit();

        const qtd = getRandomQuantity(1, 10);
        const valor = getRandomCreditValue(1000, 200000);

        const carrinhoPage = new CarrinhoPage();

        cy.log("Aguardar todas as requisições da API serem concluídas");
        waitForAllApiRequests([
            "vrEmissores",
            "vrFaqsCategorias",
            "vrFaqArtigos",
            "vrCanaisLojaDefault",
            "vrProdutosLoja",
            "vrProdutosSazonaisLoja",
            "vrModalidadesLoja",
        ]);

        cy.log("Clicar no botão <+> do produto 'Multi - Mobilidade'");
        carrinhoPage.addMobilidade();

        cy.log(`Preencher uma qualidade aleatória de cartões Multi -> ${qtd}x`);
        carrinhoPage.fillQtdMulti(qtd);

        cy.log(
            `Preencher um valor aleatório para o crédito de Mobilidade -> ${formatToBRL(
                valor
            )}`
        );
        carrinhoPage.fillMobilidadeValor(valor);

        cy.log("Validar itens no carrinho de compras");
        carrinhoPage.validateCart("Mobilidade", qtd, valor);
    });
});
