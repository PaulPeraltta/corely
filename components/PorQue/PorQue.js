import Logo from '@/components/Logo/Logo';

/* Va dentro del cierre oscuro (Contacto), arriba del formulario. */
export default function PorQue() {
  return (
    <h2 className="h2">
      <em>Por qué</em>
      <Logo color="blanco" width={190} style={{ verticalAlign: -6, marginLeft: 16 }} />
    </h2>
  );
}
