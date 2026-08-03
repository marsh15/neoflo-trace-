create index events_session_sequence_idx on public.events(session_id,sequence);
create index artifacts_expiry_idx on public.artifacts(expires_at);
create index sessions_tenant_updated_idx on public.sessions(organization_id,updated_at desc);
create index pairing_codes_expiry_idx on public.pairing_codes(expires_at) where consumed_at is null;
create or replace function public.expire_trace_data() returns void language plpgsql security definer set search_path=public as $$begin delete from artifacts where expires_at<now(); delete from sessions where status<>'approved' and created_at<now()-interval '30 days'; delete from pairing_codes where expires_at<now()-interval '1 day'; end$$;
