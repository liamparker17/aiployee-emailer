/* eslint-disable camelcase */
// Optional: sign an invite in through the customer's own Entra app instead of Microsoft's public
// client. NULL (every existing row) = unchanged default. IDs only; these apps have no secret.
exports.up = (pgm) => {
  pgm.addColumns('m365_connect_invites', { ms_client_id: { type: 'text' }, ms_tenant: { type: 'text' } });
  pgm.addConstraint('m365_connect_invites', 'm365_connect_invites_ms_app_both', {
    check: '(ms_client_id IS NULL) = (ms_tenant IS NULL)',
  });
};

exports.down = (pgm) => {
  pgm.dropConstraint('m365_connect_invites', 'm365_connect_invites_ms_app_both');
  pgm.dropColumns('m365_connect_invites', ['ms_client_id', 'ms_tenant']);
};
