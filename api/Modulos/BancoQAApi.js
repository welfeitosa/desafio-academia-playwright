export class BancoQAApi {
  constructor(request) {
    this.request = request;
  }

  async depositarApi(token, valor){
    return this.request.post('/api/banking/deposits',{
        headers: {
            "Authorization": `Bearer ${token}`
        },
        data: {
            "amount": Number(valor),
            "description": "Depositar 100 pela API",
        }  
    });
  }

}