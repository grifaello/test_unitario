import { aoQuadrado, areaTriangulo, porcentagem } from '../calculadora/novasOperacoes.js'


test("Testar a função aoQuadrado", ()=>{
    
    let resultado = aoQuadrado(4)
    expect(resultado).toBe(16)
} )


test("Testar a função areaTriangulo", ()=>{
    
    let resultado = areaTriangulo(5, 10)
    expect(resultado).toBe(25)
} )


test("Testar a função porcentagem", ()=>{
    
    let resultado = porcentagem(70)
    expect(resultado).toBe(7)
} )