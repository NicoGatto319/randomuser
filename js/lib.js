"use strict";

class Ajax {

  _URL = "https://randomuser.me/api/";

  sendRequest(method, url, parameters = {}) {
    const options = {
      baseURL: this._URL,
      url: url,
      method: method.toUpperCase(),
      headers: { Accept: "application/json" },
      responseType: "json",
      timeout: 15000
    };

    if (method.toUpperCase() === "GET") {
      options.params = parameters;
    } else {
      options.data = parameters;
    }

    return axios(options);
  }

  errore(err) {
    if (!err.response)
      alert("Connection Refused or Server timeout");
    else
      alert(`Server Error: ${err.response.status}`);
  }
}

let ajax = new Ajax();
