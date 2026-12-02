-- Signed-in users must be allowed to use the table at all; row level
-- security then decides which rows they may see. (This project does not
-- give new tables those permissions automatically.)

grant select, insert, update, delete on public.todos to authenticated;
