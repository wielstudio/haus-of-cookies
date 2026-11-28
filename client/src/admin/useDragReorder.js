import { useState } from 'react';

/* Arrastrar y soltar para reordenar filas (HTML5, sin librerías). Solo se arrastra desde la manija:
   así los campos de texto de la fila siguen siendo seleccionables.
   Uso: const drag = useDragReorder(onMove);  <li {...drag.rowProps(i)} className={drag.cls(i)}> <span {...drag.handleProps(i)}> */
export function useDragReorder(onMove) {
  const [armed, setArmed] = useState(null);
  const [from, setFrom] = useState(null);
  const [over, setOver] = useState(null);
  const reset = () => {
    setArmed(null);
    setFrom(null);
    setOver(null);
  };
  return {
    rowProps: (i) => ({
      draggable: armed === i,
      onDragStart: (e) => {
        setFrom(i);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(i));
      },
      onDragOver: (e) => {
        if (from === null) return;
        e.preventDefault();
        setOver(i);
      },
      onDrop: (e) => {
        e.preventDefault();
        if (from !== null && from !== i) onMove(from, i);
        reset();
      },
      onDragEnd: reset,
    }),
    handleProps: (i) => ({ onMouseDown: () => setArmed(i), onMouseUp: () => setArmed(null), onTouchStart: () => setArmed(i) }),
    cls: (i) => (from === i ? 'adm-sort-dragging' : over === i && from !== null && from !== i ? 'adm-sort-over' : ''),
  };
}

export function moveInList(list, from, to) {
  if (from === to || to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}
