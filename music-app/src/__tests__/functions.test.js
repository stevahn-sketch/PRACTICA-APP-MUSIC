const { sumArray, countWords, findMax, isDivisible } = require ('../../functions');

describe("sumArray(numbers)", () => {
    it("Prueba de un arreglo con numeros positivos", () => {
        expect(sumArray([1,2,3,4])).toBe(10);
    });

    it("Prueba con un arreglo de numeros negativos", () => {
        expect(sumArray([-1,-2,-3,-4])).toBe(-10);
    });

    it("Prueba con un arreglo vacio (debe retornar 0)", () => {
        expect(sumArray([])).toBe(0);
    });

    it("Prueba con un arreglo que incluya 0", () => {
        expect(sumArray([0,1,2,3])).toBe(6);
    });
})

describe ("countWords", () =>{
    it("Prueba con una cadena de texto normal", () => {
        expect (countWords("Hola mundo")).toBe(2)
    });

    it("Prueba con una cadena con espacios al inicio y final", () => {
        expect(countWords("   Hola   ")).toBe(1);
    })

    it("Prueba con una cadena vacia (debe retornar 0)", () => {
        expect(countWords()).toBe(0);
    })

    it("Prueba con una cadena con espacios consecutivos entre palabras", () => {
        expect(countWords("   Hola   mundo   ")).toBe(2);
    })
})

describe ("findMax", () => {
    it("Prueba con un arreglo de numeros positivos" , () => {
        expect(findMax([1,2,3,4])).toBe(4);
    })

    it("Prueba con un arreglo de numeros negativos", () => {
        expect(findMax([-1,-2,-3,-4])).toBe(-1);
    })

    it("Prueba con un arreglo vacio (debe retornar null)", () => {
        expect(findMax([])).toBe(null);
    })

    it("Prueba con un arreglo donde todos los numeros son iguales", () => {
        expect(findMax([5,5,5,5])).toBe(5);
    })
})

describe ("isDivisible", () => {
    it("Prueba con numeros divisibles", () => {
        expect(isDivisible(10,2)).toBe(true);
    })

    it("Prueba con numeros no divisibles", () => {
        expect(isDivisible(10,3)).toBe(false);
    })

    it("Prueba con el divisor siendo 0 (debe retornar un mensaje de error)", () => {
        expect(isDivisible(10,0)).toBe('No se puede dividir entre cero');
    })

    it("Prueba con numeros negativos como entrada", () => {
        expect(isDivisible(-10,-2)).toBe(true);
    })
})