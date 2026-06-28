import { describe, it, expect } from 'vitest';
import game from './dist/index'; 

describe('roll all gutter balls', () => {
    it('should return 0 for all gutters', () => {
        let myGame = new game() 
        for (let i=0; i < 20; i++) {
            myGame.roll(0);
        }
        expect(myGame.score()).toBe(0);
    })
})

describe('roll all 1 balls', () => {
    it('should return 20 for all 1s', () => {
        let myGame = new game() 
        for (let i=0; i < 20; i++) {
            myGame.roll(1);
        }
        expect(myGame.score()).toBe(20);
    })
})

describe('roll one spare', () => {
    it('should return 29 for a spare in the first frame and all 1s after', () => {
        let myGame = new game() 
        myGame.roll(1);
        myGame.roll(9);
        for (let i=0; i < 18; i++) {
            myGame.roll(1);
        }
        expect(myGame.score()).toBe(29);
    })
})

    describe('roll one strike', () => {
    it('should return 30 for a strike in the first frame and all 1s after', () => {
        let myGame = new game() 
        myGame.roll(10);
        for (let i=0; i < 18; i++) {
            myGame.roll(1);
        }
        expect(myGame.score()).toBe(30);
    })

})

    describe('roll spare in tenth', () => {
    it('should return 29 for a spare in the tenth frame and all 1s before', () => {
        let myGame = new game() 
        for (let i=0; i < 18; i++) {
            myGame.roll(1);
        }
        myGame.roll(1);
        myGame.roll(9);
        myGame.roll(1);
        
        expect(myGame.score()).toBe(29);
    })

})

    describe('roll strike in tenth', () => {
    it('should return 30 for a strike in the tenth frame and all 1s before', () => {
        let myGame = new game()     
        for (let i=0; i < 18; i++) {
            myGame.roll(1);
        }
        myGame.roll(10);
        myGame.roll(1);
        myGame.roll(1);
        
        expect(myGame.score()).toBe(30);
    })
    
})

    describe('roll perfect game', () => {
    it('should return 300 for a perfect game', () => {
        let myGame = new game()
        for (let i=0; i < 12; i++) {
            myGame.roll(10);
        }
        expect(myGame.score()).toBe(300);
    })

})

    describe('roll all spares', () => {
    it('should return 150 for all spares', () => {
        let myGame = new game()
        for (let i=0; i < 21; i++) {
            myGame.roll(5);
        }
        expect(myGame.score()).toBe(150);
    })

})

    describe('roll complex game', () => {
    it('should return 153 for a complex game', () => {
        let myGame = new game()
        myGame.roll(10);
        myGame.roll(7);
        myGame.roll(3);
        myGame.roll(9);
        myGame.roll(0);
        myGame.roll(10);
        myGame.roll(10);
        myGame.roll(10);
        myGame.roll(2);
        myGame.roll(3);
        myGame.roll(6);
        myGame.roll(4);
        myGame.roll(7);
        myGame.roll(3);
        myGame.roll(3);
        myGame.roll(0);
            
        expect(myGame.score()).toBe(153);
    })

})
        
        

