// Kai — decisão/execução: escolhe quem faz cada pedido (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['Kai']={nome:'Kai',funcao:'decisão/execução: escolhe quem faz cada pedido',
decidir(t){const s=t.toLowerCase();
 if(/câmera|camera|o que.*vendo|o que.*vê/.test(s))return 'Kor';
 if(/foto|captur/.test(s))return 'K-EDITOR';
 if(/deslig|ligar|conectar|desconectar/.test(s))return 'K-ONECTOR';
 return 'ALFA'}
};
