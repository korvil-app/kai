// K-ONECTOR:motor:k-ai — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-A.I", "key": "k-ai", "motor": "WebLLM", "licenca": "Apache-2.0", "fonte": "mlc-ai/web-llm", "uso": "arquiteto/assistente rodando LLM no navegador", "repo_dona": "kai", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
