const request = require("supertest");
const {server,app} = require("../index");
const mongoose = require("mongoose");
describe('GET api/tasks',()=>{
    it('it should return 200 ok',async()=>{
        const res = await request(app).get('/api/tasks');
        expect(res.statusCode).toBe(200);
    });
    it('it should return array ok',async()=>{
        const res = await request(app).get('/api/tasks');
        expect(Array.isArray(res.body)).toBe(true);
        res.body.forEach(task => {
            expect(task).toHaveProperty('_id');
            expect(task).toHaveProperty('text');
            console.log(task)
        });
    });
})

afterAll(async()=>{
    await mongoose.connection.close();
    await server.close();
})