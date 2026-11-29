import {formatCurrency} from '../../scripts/Utils/money.js';

describe('test suite: format currency', () => {
  it('convert cents into dollars', () =>{
    expect(formatCurrency(2095)).toEqual('20.95');
  });

  it('Work with 0', () =>{
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('Rounds up to the nearest cent', () =>{
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });

});