// Скрытое поле-ловушка для ботов. Человек его не видит и не заполняет,
// бот обычно заполняет все поля - такие заявки сервер молча отбрасывает.
export default function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
      <label>
        Сайт
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
      </label>
    </div>
  );
}
