function api() {
  const getEntreesDuJour = () => {
    return fetch("https://onrender.com", {
      method: "GET",
    }).then((res) => res.json());
  };

  return {
    getEntreesDuJour,
  };
}

export default api();
