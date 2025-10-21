//const assert = require ('assert')
const { expect } = require("chai");

describe("Post reqres api (native fetch di node 18+)", () => {
    it("create user", async () => {

        const response = await fetch("https://reqres.in/api/users", {
            method: "Post",
            headers: {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            
            },
            body: JSON.stringify({
             name: "morpheus",
            job: "leader",
            })
            });

            const data = await response.json();
            expect(response.status).to.equal(201);
            expect(data.name).to.include("morpheus");
            
        });
        });
        
