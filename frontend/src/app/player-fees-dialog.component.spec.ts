import { TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';
import { PlayerFeesDialogComponent } from './player-fees-dialog.component';

it('recupera o histórico do cadastro antigo sem substituir a cobrança atual', () => {
  const fixture = TestBed.createComponent(PlayerFeesDialogComponent);
  fixture.componentRef.setInput('player', {id: 'new', name: 'NETO', level: 2});
  fixture.componentRef.setInput('months', [
    {month: '2026-05', amount: 10, charges: [{playerId: 'old', playerName: 'Neto', importedPaid: true}]},
    {month: '2026-11', amount: 10, charges: [
      {playerId: 'old', playerName: 'Neto', importedPaid: true},
      {playerId: 'new', playerName: 'NETO'}
    ]}
  ]);
  const app = fixture.componentInstance;
  app.year.set('2026');
  expect(app.rows()[4].paid).toBe(true);
  expect(app.rows()[10].paid).toBe(false);
  expect(app.received()).toBe(10);
  fixture.destroy();
});
