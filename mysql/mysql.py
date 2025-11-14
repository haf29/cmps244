"""
Apply the generated MySQL schema (schema.sql) to a MySQL instance.

Usage (Windows cmd):
  1) Set environment variables:
	 set MYSQL_HOST=localhost
	 set MYSQL_PORT=3306
	 set MYSQL_USER=root
	 set MYSQL_PASSWORD=your_password

  2) Run:
	 python mysql.py

Dependencies:
  pip install mysql-connector-python

This script will read schema.sql in the same folder and execute it.
"""

from __future__ import annotations
import os
from pathlib import Path
import sys

# Prevent this module (mysql.py) from shadowing the third-party `mysql` package.
_SCRIPT_DIR = Path(__file__).resolve().parent
_REMOVED_PATH = False
if str(_SCRIPT_DIR) in sys.path:
	sys.path.remove(str(_SCRIPT_DIR))
	_REMOVED_PATH = True

try:
	import mysql.connector  # type: ignore
except Exception:
	print("mysql-connector-python is required. Install with: pip install mysql-connector-python")
	raise
finally:
	if _REMOVED_PATH:
		sys.path.insert(0, str(_SCRIPT_DIR))


def get_conn_params() -> dict:
	return {
		"host": os.environ.get("MYSQL_HOST", "localhost"),
		"port": int(os.environ.get("MYSQL_PORT", "3306")),
		"user": os.environ.get("MYSQL_USER", "root"),
		"password": os.environ.get("MYSQL_PASSWORD", ""),
		"use_pure": True,
		"charset": "utf8mb4",
		"collation": "utf8mb4_unicode_ci",
		# We intentionally do not pass database here because the script includes
		# a CREATE DATABASE and USE statement.
		"autocommit": True,
	}


def read_schema() -> str:
	schema_path = Path(__file__).with_name("schema.sql")
	if not schema_path.exists():
		print(f"Could not find schema file at {schema_path}")
		sys.exit(1)
	return schema_path.read_text(encoding="utf-8")


def split_sql_statements(sql_text: str) -> list[str]:
	statements: list[str] = []
	buffer: list[str] = []
	in_single = in_double = in_backtick = False
	in_line_comment = in_block_comment = False
	length = len(sql_text)
	i = 0
	while i < length:
		char = sql_text[i]
		nxt = sql_text[i + 1] if i + 1 < length else ""

		if in_line_comment:
			if char == "\n":
				in_line_comment = False
			buffer.append(char)
			i += 1
			continue

		if in_block_comment:
			if char == "*" and nxt == "/":
				buffer.extend([char, nxt])
				i += 2
				in_block_comment = False
			else:
				buffer.append(char)
				i += 1
			continue

		if not (in_single or in_double or in_backtick):
			if char == "-" and nxt == "-":
				buffer.extend([char, nxt])
				i += 2
				in_line_comment = True
				continue
			if char == "/" and nxt == "*":
				buffer.extend([char, nxt])
				i += 2
				in_block_comment = True
				continue

		if char == "'" and not in_double and not in_backtick:
			escaped = i > 0 and sql_text[i - 1] == "\\"
			if not escaped:
				in_single = not in_single
		elif char == '"' and not in_single and not in_backtick:
			escaped = i > 0 and sql_text[i - 1] == "\\"
			if not escaped:
				in_double = not in_double
		elif char == "`" and not in_single and not in_double:
			in_backtick = not in_backtick

		if char == ";" and not any([in_single, in_double, in_backtick, in_line_comment, in_block_comment]):
			stmt = "".join(buffer).strip()
			if stmt:
				statements.append(stmt)
			buffer = []
			i += 1
			continue

		buffer.append(char)
		i += 1

	remaining = "".join(buffer).strip()
	if remaining:
		statements.append(remaining)
	return statements


def execute_schema(sql_text: str) -> None:
	conn = mysql.connector.connect(**get_conn_params())
	try:
		cur = conn.cursor()
		statements = split_sql_statements(sql_text)
		for idx, stmt in enumerate(statements, start=1):
			try:
				cur.execute(stmt)
			except Exception:
				print(f"Failed at statement #{idx}: {stmt[:200]}...")
				raise
		cur.close()
	finally:
		conn.close()


def main() -> None:
	sql = read_schema()
	execute_schema(sql)
	print("Schema applied successfully.")


if __name__ == "__main__":
	main()
