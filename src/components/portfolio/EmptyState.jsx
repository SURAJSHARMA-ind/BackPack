function EmptyState({ message, action }) {
  return (
    <div className='rounded-xl border border-dashed border-gray-600 p-6 text-center text-gray-400'>
      <p>{message}</p>
      {action}
    </div>
  );
}

export default EmptyState;
