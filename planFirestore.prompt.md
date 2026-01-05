## Plan: Coleções Firestore TapPay

Vamos criar as coleções e índices que o app já usa (`cards`, `transactions`, `systemLogs`), garantindo compatibilidade com o código atual.

### Steps
1. Criar coleção `cards` (ID = código em maiúsculas) com campos: `code:string`, `type:string`, `initialValue:number`, `balance:number`, `totalSpent:number`, `active:boolean`, `createdAt:timestamp`, `lastTransaction:{amount:number,date:timestamp,operator:string,zone:string,type:string}|null`.
2. Criar coleção `transactions` para histórico: campos `cardCode:string`, `amount:number`, `date:timestamp`, `operator:string`, `zone:string`, `type:string ("debit")`.
3. Criar coleção `systemLogs`: campos `text:string`, `timestamp:timestamp`.
4. Configurar índice composto em `transactions`: filtro `cardCode ==` + `orderBy date desc`. Os demais usam índices padrão.
5. (Opcional) Ajustar regras de segurança: apenas operadores/admin podem criar cartões, debitar e escrever logs; `transactions` e `systemLogs` como append-only; validar que o ID do doc em `cards` corresponde ao `code` em maiúsculas e que `amount > 0` em débitos.

### Further Considerations
1. Precisa de batch/transaction obrigatório nas regras para sincronizar débito + lançamento de transação? (recomendo sim)
2. Quer limitar leitura de `systemLogs` a admins apenas?
