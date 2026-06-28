"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class game {
    constructor() {
        this.totalScore = 0;
        this.rolls = [];
    }
    roll(pins) {
        this.rolls.push(pins);
    }
    score() {
        let frame = 0;
        for (let i = 0; i < this.rolls.length; i++) {
            if (is_spare(this.rolls[i], this.rolls[i + 1])) {
                this.totalScore += this.rolls[i];
                this.totalScore += this.rolls[i + 1];
                this.totalScore += this.rolls[i + 2];
                i++;
                frame++;
            }
            else if (is_strike(this.rolls[i])) {
                this.totalScore += this.rolls[i];
                this.totalScore += this.rolls[i + 1];
                this.totalScore += this.rolls[i + 2];
                frame++;
            }
            else {
                this.totalScore += this.rolls[i];
                this.totalScore += this.rolls[i + 1];
                i++;
                frame++;
            }
            if (frame == 10) {
                break;
            }
        }
        return this.totalScore;
    }
}
exports.default = game;
function is_strike(firstBall) {
    if (firstBall == 10)
        return true;
    else
        return false;
}
function is_spare(firstBall, secondBall) {
    if (firstBall + secondBall == 10)
        return true;
    else
        return false;
}
//# sourceMappingURL=index.js.map