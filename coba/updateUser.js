const { expect } = require("chai");

describe("PATCH reqres api", () => {
  it("update user", async () => {
    const response = await fetch("https://reqres.in/api/users/2", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "morpheus",
        job: "zion resident",
      }),
    });

    const data = await response.json();

    expect(response.status).to.equal(200);
    expect(data.name).to.equal("morpheus");
    expect(data.job).to.equal("zion resident");
   // expect(data).to.have.property("updatedAt");
  });
});