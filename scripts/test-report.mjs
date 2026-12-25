// report.js: which rows of a pasted order sheet are counted, and in which group.
import assert from 'node:assert/strict';
import { tally } from '../report.js';

const counts = text => { const { tryon, other } = tally(text); return [tryon.d, tryon.r, other.d, other.r]; };
const check = (name, text, want) => assert.deepEqual(counts(text), want, name);

check('plain rows, with a header and an unknown status', 'code,status\nPD-AAAAA,delivered\nPD-BBBBB,returned\n17,RTO\n18,delivered\n19,pending', [1, 1, 1, 1]);
check('tab-separated rows with Windows line ends', 'PD-AAAAA\tDelivered\r\n17\tReturned\r\n', [1, 0, 0, 1]);
check('quoted fields', '"code","status"\n"PD-AB12C","Delivered"\n"17" , "RTO"', [1, 0, 0, 1]);
check('quoted fields between tabs', '"PD-AB12C"\t"Returned"', [0, 1, 0, 0]);
check('a comma inside the code stays in the code', '"PD-AB12C, gift",delivered', [1, 0, 0, 0]);
check('"" is one quote', '"PD-AB12C ""gift""",delivered', [1, 0, 0, 0]);
check('a note after the status is ignored', '1043,"Returned, damaged"\nPD-AB12C,"Delivered, late"', [1, 0, 0, 1]);
check('an unknown status with a note is skipped', '1043,"Pending, returned last time"', [0, 0, 0, 0]);
check('a quote inside a plain field is kept', '7" bangle,delivered', [0, 0, 1, 0]);
check('an empty code counts as another order', ',returned', [0, 0, 0, 1]);
check('nothing pasted', '', [0, 0, 0, 0]);
console.log('report tally ok');
