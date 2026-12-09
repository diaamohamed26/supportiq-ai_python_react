--
-- PostgreSQL database dump
--

\restrict adDL4t1IowN5N7FBxadbywinZ0a5QVXBFa5ERY605gpbx5lQnAcXoLWHhEyU72Y

-- Dumped from database version 16.16 (Debian 16.16-1.pgdg12+1)
-- Dumped by pg_dump version 16.16 (Debian 16.16-1.pgdg12+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: vector; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA public;


--
-- Name: EXTENSION vector; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION vector IS 'vector data type and ivfflat and hnsw access methods';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: alembic_version; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.alembic_version (
    version_num character varying(32) NOT NULL
);


ALTER TABLE public.alembic_version OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    full_name character varying(150) NOT NULL,
    email character varying(255) NOT NULL,
    hashed_password character varying(255) NOT NULL,
    role character varying(20) NOT NULL,
    is_active boolean NOT NULL,
    is_verified boolean NOT NULL,
    created_at timestamp with time zone NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: alembic_version; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.alembic_version (version_num) FROM stdin;
b1a477dd52e0
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, full_name, email, hashed_password, role, is_active, is_verified, created_at) FROM stdin;
1	diaa mohamed abdelazize	diaamazize98@gmail.com	$argon2id$v=19$m=65536,t=3,p=4$txkyLMuj1tXdmRJyFSysAg$LI2dHJCVXElumTlWcMoioky6Piiwp5vc6u0KVQel6MU	admin	t	t	2026-12-04 18:31:17.278384+00
2	diaa agent	agentdiaa98@gmail.com	$argon2id$v=19$m=65536,t=3,p=4$vh5lVfn481+2N+pmSr74SQ$/JDgNm5MTNBL8ykllE6CUUQbsXquqUcecuZn/5l6YXE	agent	t	t	2026-12-04 20:16:44.775744+00
3	Test Customer	supportiq.test2026@gmail.com	$argon2id$v=19$m=65536,t=3,p=4$CeWBewK7KPWFwOEgD6OhuA$qAsp28jcIXhV3/0t1IMmxBY32RMJdRSwo9RsiaQgxbU	customer	t	f	2026-12-04 20:36:16.778858+00
4	Customer Test Two	customer.test.two@gmail.com	$argon2id$v=19$m=65536,t=3,p=4$FLhqbDycF42x10LsOxUQzQ$/nTti4LBfY/EtCUj2reQ1ENzH51OKjt6vgMoCqg40i0	customer	t	f	2026-12-04 20:38:21.641927+00
5	SupportIQ Test User	supportiq.test.2026@gmail.com	$argon2id$v=19$m=65536,t=3,p=4$ry/M/X82L7v3vMAoCubUIA$BUwFID6CzG7WTxOVI8lRgE9c1NFSmqrpxCuUKu4nRnU	customer	t	f	2026-12-04 20:41:47.281817+00
6	diaa mohamed	diaamazize88@gmail.com	$argon2id$v=19$m=65536,t=3,p=4$UuPc6iwJ8b47ciHkhMDv6A$jJctjvAdCO4cxmj3GzPLXhFsiNL+W/r0rvGafQZfWqg	customer	t	f	2026-12-04 20:43:28.783624+00
\.


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 6, true);


--
-- Name: alembic_version alembic_version_pkc; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.alembic_version
    ADD CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: ix_users_email; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX ix_users_email ON public.users USING btree (email);


--
-- Name: ix_users_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_users_id ON public.users USING btree (id);


--
-- PostgreSQL database dump complete
--

\unrestrict adDL4t1IowN5N7FBxadbywinZ0a5QVXBFa5ERY605gpbx5lQnAcXoLWHhEyU72Y

