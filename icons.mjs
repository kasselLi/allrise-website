const paths = {
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.75"/>',
  clock:'<circle cx="12" cy="12" r="9.3"/><path d="M12 6.9v5.5l3.7 2.1"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.6 12h18.8"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  phone:'<path d="M7.2 2.8H4.1c-1.1 0-2 .9-1.9 2a19 19 0 0 0 17.1 17c1.1.1 2-.8 2-1.9v-3.3c0-.9-.6-1.7-1.5-1.9l-3.6-.9a2 2 0 0 0-1.8.5l-1.8 1.8a15.4 15.4 0 0 1-4.8-4.9l1.7-1.7a2 2 0 0 0 .5-1.9l-.9-3.4a2 2 0 0 0-1.9-1.4Z"/>',
  whatsapp:'<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M12.1 1a10.8 10.8 0 0 0-9.4 16.1L1.1 23l6-1.6a10.8 10.8 0 1 0 5-20.4Zm0 1.9a9 9 0 1 1-4.6 16.7l-.3-.2-3.5.9 1-3.5-.2-.3a9 9 0 0 1 7.6-13.6ZM9.2 6.6c-.2-.4-.4-.4-.7-.4h-.6c-.3 0-.6.1-1 .5-.3.3-1.1 1.2-1.1 2.8 0 1.7 1.2 3.3 1.4 3.5.2.3 2.4 3.8 6 5.1 2.6.9 3.4.3 4-.1.7-.5 1.1-1.3 1.2-2.1.1-.4 0-.6-.2-.7l-2.8-1.4c-.4-.1-.5-.1-.8.2l-1.2 1.4c-.2.2-.4.2-.7.1a8.9 8.9 0 0 1-4.2-3.8c-.2-.3 0-.5.1-.7.5-.5.9-.9 1.1-1.4.1-.2.1-.4 0-.7Z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
  code:'<path d="m7 6-5.5 6L7 18m10-12 5.5 6L17 18M14.2 3l-4.4 18"/>',
  workflow:'<rect x="2" y="3" width="8" height="7" rx="2"/><rect x="14" y="14" width="8" height="7" rx="2"/><path d="M14 6h2a2 2 0 0 1 2 2v2M10 18H8a2 2 0 0 1-2-2v-2"/>',
  server:'<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.3m-.3 11h.3"/>',
  headphones:'<path d="M3 15v-4a9 9 0 0 1 18 0v5a4 4 0 0 1-4 4h-4"/><rect x="3" y="11" width="4.5" height="7" rx="1.7"/><rect x="16.5" y="11" width="4.5" height="7" rx="1.7"/>',
  monitor:'<rect x="2" y="3" width="20" height="14" rx="2.5"/><path d="M8 21h8m-4-4v4"/>',
  wifi:'<path d="M2 8.3a16.3 16.3 0 0 1 20 0m-17 4a11.4 11.4 0 0 1 14 0m-11 3.9a6.8 6.8 0 0 1 8 0"/><circle cx="12" cy="20" r=".8" fill="currentColor"/>',
  shield:'<path d="M12 2c3.6 2.3 8.5 3.5 8.5 3.5v6.2c0 6.2-8.5 10.3-8.5 10.3S3.5 18 3.5 11.7V5.5S8.4 4.3 12 2Z"/><path d="m8.5 12 2.4 2.4 4.8-5"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  cross:'<path d="m6 6 12 12M6 18 18 6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  chat:'<path d="M21 11a9 9 0 0 1-9 9 11 11 0 0 1-4.1-.8l-5.5 1.6 1.7-5.1A9 9 0 1 1 21 11Z"/><circle cx="8" cy="11" r=".5"/><circle cx="12" cy="11" r=".5"/><circle cx="16" cy="11" r=".5"/>',
  list:'<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" fill="#0b1122" rx="1"/><path d="M9 11h6m-6 5h4"/>',
  done:'<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12 3 3 6-6"/>',
  instagram:'<rect x="2.5" y="2.5" width="19" height="19" rx="5.7"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.6" cy="6.4" r=".65" fill="currentColor"/>',
  pause:'<path d="M8 6v12M16 6v12" stroke-width="3"/>',
  play:'<path d="M7 4v16l12-8Z" fill="currentColor"/>'
};
export function icon(key) {
  if (!(key in paths)) throw new Error('Unknown icon '+key);
  return '<svg class="icon i-'+key+'" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[key]+'</svg>';
}
