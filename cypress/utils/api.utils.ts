interface ApiInterceptConfig {
    url: string;
    alias: string;
}

/**
 * Configura interceptadores de API para testes Cypress ao definir aliases para rotas.
 * Este método percorre um array de objetos de configuração e cria interceptadores
 * usando `cy.intercept` com a URL e o alias fornecidos.
 *
 * @param configs - Um array de objetos contendo a URL e o alias para cada interceptador de API.
 * @param configs.url - A URL ou padrão de URL a ser interceptado.
 * @param configs.alias - O alias para identificar a requisição interceptada.
 * @example
 * ```typescript
 * const apiConfigs = [
 *   { url: 'https://api.vr.com.br/bff-loja-vr-compre/v1/configuracoes/emissores-loja/VRPAT', alias: 'vrEmissores' },
 * ];
 * setupApiIntercepts(apiConfigs);
 * ```
 * @returns {void} Este método não retorna valor.
 */
export const setupApiIntercepts = (configs: ApiInterceptConfig[]) => {
    configs.forEach(({ url, alias }) => {
        cy.intercept(url).as(alias);
    });
};

/**
 * Aguarda a conclusão de todas as requisições de API interceptadas com base nos aliases fornecidos.
 * Este método utiliza `cy.wait` para aguardar as requisições e verifica se os códigos de status das respostas
 * estão entre os valores esperados (200, 201, 204). Se uma requisição não responder com sucesso, lança um erro.
 *
 * @param aliases - Um array de strings representando os aliases das requisições interceptadas (ex.: ['vrEmissores', 'vrFaqsCategorias']).
 *
 * @example
 * ```typescript
 * const apiConfigs = [
 *   { url: 'https://api.vr.com.br/bff-loja-vr-compre/v1/configuracoes/emissores-loja/VRPAT', alias: 'vrEmissores' },
 * ];
 * setupApiIntercepts(apiConfigs);
 * waitForAllApiRequests(['vrEmissores', 'vrFaqsCategorias']);
 * ```
 *
 * @nota
 * - O tempo de espera máximo é definido como 30 segundos (`timeout: 30000`).
 * - Se uma requisição não tiver resposta (`interception.response` ausente), um erro será lançado.
 * - Este método assume que os interceptadores foram configurados previamente com `setupApiIntercepts`.
 *
 * @returns {void} Este método não retorna valor diretamente, mas lança erros se as validações falharem.
 */
export const waitForAllApiRequests = (aliases: string[]) => {
    cy.wait(
        aliases.map((alias) => `@${alias}`),
        { timeout: 30000 }
    ).then((interceptions) => {
        interceptions.forEach((interception) => {
            const url = interception.request.url;
            if (interception.response) {
                cy.wrap(interception.response.statusCode).should(
                    "be.oneOf",
                    [200, 201, 204]
                );
            } else {
                throw new Error(`API '${url}' não respondeu com sucesso`);
            }
        });
    });
};
