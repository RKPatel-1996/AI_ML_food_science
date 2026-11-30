const e="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDM5MSIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRpdGxlIGRlc2MiPg0KPHRpdGxlIGlkPSJ0aXRsZSI+RnJvbSBkYXRhIHRvIHNjaWVudGlmaWMgaW50ZXJwcmV0YXRpb248L3RpdGxlPjxkZXNjIGlkPSJkZXNjIj5NaWxrIHNhbXBsZTogaHlwb3RoZXRpY2FsIHBIIG1lYXN1cmVtZW50cy4gMDEgIFJFQ09SRDogSW5pdGlhbCBwSDogNi43IExhdGVyIHBIOiA2LjM7IDAyICBDT01QQVJFOiBUaGUgcmVjb3JkZWQgcEggZGVjcmVhc2VkLiBDaGVjayBtZWFzdXJlbWVudCBjb25kaXRpb25zLjsgMDMgIElOVEVSUFJFVDogV2h5IGRpZCBpdCBkZWNyZWFzZT8gRnVydGhlciBldmlkZW5jZSBpcyBuZWVkZWQuPC9kZXNjPg0KPHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iMzkxIiByeD0iMjAiIGZpbGw9IiNmNWY3ZjUiLz4NCjx0ZXh0IHg9IjQwIiB5PSI1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjM0IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMTUzNjNiIj5Gcm9tIGRhdGEgdG8gc2NpZW50aWZpYyBpbnRlcnByZXRhdGlvbjwvdGV4dD4NCjx0ZXh0IHg9IjQwIiB5PSI4OSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjNDk2MDY0Ij5NaWxrIHNhbXBsZTogaHlwb3RoZXRpY2FsIHBIIG1lYXN1cmVtZW50czwvdGV4dD4NCjxyZWN0IHg9IjQwLjAiIHk9IjEyMCIgd2lkdGg9IjM2MS4zMzMzMzMzMzMzMzMzIiBoZWlnaHQ9IjE1NiIgcng9IjEyIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjYzRkM2QwIiBzdHJva2Utd2lkdGg9IjIiLz4NCjx0ZXh0IHg9IjU4LjAiIHk9IjE1NCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMTc2OTVmIj4wMSAgUkVDT1JEPC90ZXh0Pg0KPHRleHQgeD0iNTguMCIgeT0iMTkwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPkluaXRpYWwgcEg6IDYuNzwvdGV4dD4NCjx0ZXh0IHg9IjU4LjAiIHk9IjIxNyIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5MYXRlciBwSDogNi4zPC90ZXh0Pg0KPHJlY3QgeD0iNDE5LjMzMzMzMzMzMzMzMzMiIHk9IjEyMCIgd2lkdGg9IjM2MS4zMzMzMzMzMzMzMzMzIiBoZWlnaHQ9IjE1NiIgcng9IjEyIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjYzRkM2QwIiBzdHJva2Utd2lkdGg9IjIiLz4NCjx0ZXh0IHg9IjQzNy4zMzMzMzMzMzMzMzMzIiB5PSIxNTQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNSIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iIzE3Njk1ZiI+MDIgIENPTVBBUkU8L3RleHQ+DQo8dGV4dCB4PSI0MzcuMzMzMzMzMzMzMzMzMyIgeT0iMTkwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPlRoZSByZWNvcmRlZCBwSCBkZWNyZWFzZWQuPC90ZXh0Pg0KPHRleHQgeD0iNDM3LjMzMzMzMzMzMzMzMzMiIHk9IjIxNyIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5DaGVjayBtZWFzdXJlbWVudCBjb25kaXRpb25zLjwvdGV4dD4NCjxyZWN0IHg9Ijc5OC42NjY2NjY2NjY2NjY2IiB5PSIxMjAiIHdpZHRoPSIzNjEuMzMzMzMzMzMzMzMzMyIgaGVpZ2h0PSIxNTYiIHJ4PSIxMiIgZmlsbD0id2hpdGUiIHN0cm9rZT0iI2M0ZDNkMCIgc3Ryb2tlLXdpZHRoPSIyIi8+DQo8dGV4dCB4PSI4MTYuNjY2NjY2NjY2NjY2NiIgeT0iMTU0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMxNzY5NWYiPjAzICBJTlRFUlBSRVQ8L3RleHQ+DQo8dGV4dCB4PSI4MTYuNjY2NjY2NjY2NjY2NiIgeT0iMTkwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPldoeSBkaWQgaXQgZGVjcmVhc2U/PC90ZXh0Pg0KPHRleHQgeD0iODE2LjY2NjY2NjY2NjY2NjYiIHk9IjIxNyIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5GdXJ0aGVyIGV2aWRlbmNlIGlzIG5lZWRlZC48L3RleHQ+DQo8dGV4dCB4PSI0MCIgeT0iMzYzIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiM0OTYwNjQiPk9ic2VydmF0aW9uIOKJoCBleHBsYW5hdGlvbi4gVGhlIHJlYWRpbmdzIGRvIG5vdCBlc3RhYmxpc2ggYSBjYXVzZS48L3RleHQ+DQo8L3N2Zz4=",a="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDM5MSIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRpdGxlIGRlc2MiPg0KPHRpdGxlIGlkPSJ0aXRsZSI+SG93IGRhdGEgYXJlIG9yZ2FuaXplZDwvdGl0bGU+PGRlc2MgaWQ9ImRlc2MiPlRocmVlIHdheXMgdG8gcmVjb3JkIGluZm9ybWF0aW9uIGFib3V0IGEgZm9vZCBzYW1wbGUuIFNUUlVDVFVSRUQ6IFNhbXBsZSBJRCB8IG1hc3MgKGcpIEIwMSAgICAgICAgICB8IDE1MCBCMDIgICAgICAgICAgfCAxMjA7IFNFTUktU1RSVUNUVVJFRDogU2FtcGxlOiBCMDEgSW5zdHJ1bWVudDogYmFsYW5jZSBPcHRpb25hbDogY2FsaWJyYXRpb24gbm90ZTsgVU5TVFJVQ1RVUkVEOiBGb29kIHBob3RvZ3JhcGggRnJlZS10ZXh0IGRlc2NyaXB0aW9uIFJlY29yZGVkIGludGVydmlldzwvZGVzYz4NCjxyZWN0IHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjM5MSIgcng9IjIwIiBmaWxsPSIjZjVmN2Y1Ii8+DQo8dGV4dCB4PSI0MCIgeT0iNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIzNCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iIzE1MzYzYiI+SG93IGRhdGEgYXJlIG9yZ2FuaXplZDwvdGV4dD4NCjx0ZXh0IHg9IjQwIiB5PSI4OSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjNDk2MDY0Ij5UaHJlZSB3YXlzIHRvIHJlY29yZCBpbmZvcm1hdGlvbiBhYm91dCBhIGZvb2Qgc2FtcGxlPC90ZXh0Pg0KPHJlY3QgeD0iNDAuMCIgeT0iMTIwIiB3aWR0aD0iMzYxLjMzMzMzMzMzMzMzMzMiIGhlaWdodD0iMTU2IiByeD0iMTIiIGZpbGw9IndoaXRlIiBzdHJva2U9IiNjNGQzZDAiIHN0cm9rZS13aWR0aD0iMiIvPg0KPHRleHQgeD0iNTguMCIgeT0iMTU0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMxNzY5NWYiPlNUUlVDVFVSRUQ8L3RleHQ+DQo8dGV4dCB4PSI1OC4wIiB5PSIxOTAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+U2FtcGxlIElEIHwgbWFzcyAoZyk8L3RleHQ+DQo8dGV4dCB4PSI1OC4wIiB5PSIyMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+QjAxICAgICAgICAgIHwgMTUwPC90ZXh0Pg0KPHRleHQgeD0iNTguMCIgeT0iMjQ0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPkIwMiAgICAgICAgICB8IDEyMDwvdGV4dD4NCjxyZWN0IHg9IjQxOS4zMzMzMzMzMzMzMzMzIiB5PSIxMjAiIHdpZHRoPSIzNjEuMzMzMzMzMzMzMzMzMyIgaGVpZ2h0PSIxNTYiIHJ4PSIxMiIgZmlsbD0id2hpdGUiIHN0cm9rZT0iI2M0ZDNkMCIgc3Ryb2tlLXdpZHRoPSIyIi8+DQo8dGV4dCB4PSI0MzcuMzMzMzMzMzMzMzMzMyIgeT0iMTU0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMxNzY5NWYiPlNFTUktU1RSVUNUVVJFRDwvdGV4dD4NCjx0ZXh0IHg9IjQzNy4zMzMzMzMzMzMzMzMzIiB5PSIxOTAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+U2FtcGxlOiBCMDE8L3RleHQ+DQo8dGV4dCB4PSI0MzcuMzMzMzMzMzMzMzMzMyIgeT0iMjE3IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPkluc3RydW1lbnQ6IGJhbGFuY2U8L3RleHQ+DQo8dGV4dCB4PSI0MzcuMzMzMzMzMzMzMzMzMyIgeT0iMjQ0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPk9wdGlvbmFsOiBjYWxpYnJhdGlvbiBub3RlPC90ZXh0Pg0KPHJlY3QgeD0iNzk4LjY2NjY2NjY2NjY2NjYiIHk9IjEyMCIgd2lkdGg9IjM2MS4zMzMzMzMzMzMzMzMzIiBoZWlnaHQ9IjE1NiIgcng9IjEyIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjYzRkM2QwIiBzdHJva2Utd2lkdGg9IjIiLz4NCjx0ZXh0IHg9IjgxNi42NjY2NjY2NjY2NjY2IiB5PSIxNTQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNSIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iIzE3Njk1ZiI+VU5TVFJVQ1RVUkVEPC90ZXh0Pg0KPHRleHQgeD0iODE2LjY2NjY2NjY2NjY2NjYiIHk9IjE5MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5Gb29kIHBob3RvZ3JhcGg8L3RleHQ+DQo8dGV4dCB4PSI4MTYuNjY2NjY2NjY2NjY2NiIgeT0iMjE3IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPkZyZWUtdGV4dCBkZXNjcmlwdGlvbjwvdGV4dD4NCjx0ZXh0IHg9IjgxNi42NjY2NjY2NjY2NjY2IiB5PSIyNDQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+UmVjb3JkZWQgaW50ZXJ2aWV3PC90ZXh0Pg0KPHRleHQgeD0iNDAiIHk9IjM2MyIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjNDk2MDY0Ij5Pcmdhbml6YXRpb24gZGVzY3JpYmVzIHRoZSByZXByZXNlbnRhdGlvbiwgbm90IHRoZSBxdWFsaXR5IG9mIHRoZSBkYXRhLjwvdGV4dD4NCjwvc3ZnPg==",t="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDU2NSIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRpdGxlIGRlc2MiPg0KPHRpdGxlIGlkPSJ0aXRsZSI+Rml2ZSBxdWVzdGlvbnMgYWJvdXQgYmlnIGRhdGE8L3RpdGxlPjxkZXNjIGlkPSJkZXNjIj5BIHRlYWNoaW5nIGZyYW1ld29yayBmb3IgZm9vZCBhbmQgaGVhbHRoIHJlc2VhcmNoLiBWT0xVTUU6IEhvdyBtdWNoIGlzIGNvbGxlY3RlZD8gTGFyZ2UgY29sbGVjdGlvbnMgb2YgcmVjb3Jkcy47IFZFTE9DSVRZOiBIb3cgZmFzdCBkb2VzIGRhdGEgYXJyaXZlPyBSZXBlYXRlZCBzZW5zb3IgbWVhc3VyZW1lbnRzLjsgVkFSSUVUWTogV2hhdCBmb3JtcyBhcmUgcHJlc2VudD8gSW1hZ2VzLCBub3RlcyBhbmQgbnVtYmVycy47IFZFUkFDSVRZOiBDYW4gdGhlIHJlY29yZHMgYmUgdHJ1c3RlZD8gTWlzc2luZyBvciBpbmFjY3VyYXRlIGVudHJpZXMuOyBWQUxVRTogV2hhdCBxdWVzdGlvbiBjYW4gaXQgYW5zd2VyPyBQYXR0ZXJucyBpbiBudXRyaXRpb25hbCByaXNrLjwvZGVzYz4NCjxyZWN0IHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjU2NSIgcng9IjIwIiBmaWxsPSIjZjVmN2Y1Ii8+DQo8dGV4dCB4PSI0MCIgeT0iNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIzNCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iIzE1MzYzYiI+Rml2ZSBxdWVzdGlvbnMgYWJvdXQgYmlnIGRhdGE8L3RleHQ+DQo8dGV4dCB4PSI0MCIgeT0iODkiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzQ5NjA2NCI+QSB0ZWFjaGluZyBmcmFtZXdvcmsgZm9yIGZvb2QgYW5kIGhlYWx0aCByZXNlYXJjaDwvdGV4dD4NCjxyZWN0IHg9IjQwLjAiIHk9IjEyMCIgd2lkdGg9IjM2MS4zMzMzMzMzMzMzMzMzIiBoZWlnaHQ9IjE1NiIgcng9IjEyIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjYzRkM2QwIiBzdHJva2Utd2lkdGg9IjIiLz4NCjx0ZXh0IHg9IjU4LjAiIHk9IjE1NCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMTc2OTVmIj5WT0xVTUU8L3RleHQ+DQo8dGV4dCB4PSI1OC4wIiB5PSIxOTAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+SG93IG11Y2ggaXMgY29sbGVjdGVkPzwvdGV4dD4NCjx0ZXh0IHg9IjU4LjAiIHk9IjIxNyIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5MYXJnZSBjb2xsZWN0aW9ucyBvZiByZWNvcmRzLjwvdGV4dD4NCjxyZWN0IHg9IjQxOS4zMzMzMzMzMzMzMzMzIiB5PSIxMjAiIHdpZHRoPSIzNjEuMzMzMzMzMzMzMzMzMyIgaGVpZ2h0PSIxNTYiIHJ4PSIxMiIgZmlsbD0id2hpdGUiIHN0cm9rZT0iI2M0ZDNkMCIgc3Ryb2tlLXdpZHRoPSIyIi8+DQo8dGV4dCB4PSI0MzcuMzMzMzMzMzMzMzMzMyIgeT0iMTU0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMxNzY5NWYiPlZFTE9DSVRZPC90ZXh0Pg0KPHRleHQgeD0iNDM3LjMzMzMzMzMzMzMzMzMiIHk9IjE5MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5Ib3cgZmFzdCBkb2VzIGRhdGEgYXJyaXZlPzwvdGV4dD4NCjx0ZXh0IHg9IjQzNy4zMzMzMzMzMzMzMzMzIiB5PSIyMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+UmVwZWF0ZWQgc2Vuc29yIG1lYXN1cmVtZW50cy48L3RleHQ+DQo8cmVjdCB4PSI3OTguNjY2NjY2NjY2NjY2NiIgeT0iMTIwIiB3aWR0aD0iMzYxLjMzMzMzMzMzMzMzMzMiIGhlaWdodD0iMTU2IiByeD0iMTIiIGZpbGw9IndoaXRlIiBzdHJva2U9IiNjNGQzZDAiIHN0cm9rZS13aWR0aD0iMiIvPg0KPHRleHQgeD0iODE2LjY2NjY2NjY2NjY2NjYiIHk9IjE1NCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMTc2OTVmIj5WQVJJRVRZPC90ZXh0Pg0KPHRleHQgeD0iODE2LjY2NjY2NjY2NjY2NjYiIHk9IjE5MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5XaGF0IGZvcm1zIGFyZSBwcmVzZW50PzwvdGV4dD4NCjx0ZXh0IHg9IjgxNi42NjY2NjY2NjY2NjY2IiB5PSIyMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+SW1hZ2VzLCBub3RlcyBhbmQgbnVtYmVycy48L3RleHQ+DQo8cmVjdCB4PSI0MC4wIiB5PSIyOTQiIHdpZHRoPSIzNjEuMzMzMzMzMzMzMzMzMyIgaGVpZ2h0PSIxNTYiIHJ4PSIxMiIgZmlsbD0id2hpdGUiIHN0cm9rZT0iI2M0ZDNkMCIgc3Ryb2tlLXdpZHRoPSIyIi8+DQo8dGV4dCB4PSI1OC4wIiB5PSIzMjgiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNSIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iIzE3Njk1ZiI+VkVSQUNJVFk8L3RleHQ+DQo8dGV4dCB4PSI1OC4wIiB5PSIzNjQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+Q2FuIHRoZSByZWNvcmRzIGJlIHRydXN0ZWQ/PC90ZXh0Pg0KPHRleHQgeD0iNTguMCIgeT0iMzkxIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPk1pc3Npbmcgb3IgaW5hY2N1cmF0ZSBlbnRyaWVzLjwvdGV4dD4NCjxyZWN0IHg9IjQxOS4zMzMzMzMzMzMzMzMzIiB5PSIyOTQiIHdpZHRoPSIzNjEuMzMzMzMzMzMzMzMzMyIgaGVpZ2h0PSIxNTYiIHJ4PSIxMiIgZmlsbD0id2hpdGUiIHN0cm9rZT0iI2M0ZDNkMCIgc3Ryb2tlLXdpZHRoPSIyIi8+DQo8dGV4dCB4PSI0MzcuMzMzMzMzMzMzMzMzMyIgeT0iMzI4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMxNzY5NWYiPlZBTFVFPC90ZXh0Pg0KPHRleHQgeD0iNDM3LjMzMzMzMzMzMzMzMzMiIHk9IjM2NCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5XaGF0IHF1ZXN0aW9uIGNhbiBpdCBhbnN3ZXI/PC90ZXh0Pg0KPHRleHQgeD0iNDM3LjMzMzMzMzMzMzMzMzMiIHk9IjM5MSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5QYXR0ZXJucyBpbiBudXRyaXRpb25hbCByaXNrLjwvdGV4dD4NCjx0ZXh0IHg9IjQwIiB5PSI1MzciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjUwMCIgZmlsbD0iIzQ5NjA2NCI+Tm8gdW5pdmVyc2FsIHNpemUgdGhyZXNob2xkLiBOSVNUIGFsc28gZW1waGFzaXplcyB2YXJpYWJpbGl0eSBhbmQgc2NhbGFiaWxpdHkuPC90ZXh0Pg0KPC9zdmc+",i="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDU2NSIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRpdGxlIGRlc2MiPg0KPHRpdGxlIGlkPSJ0aXRsZSI+RkFJUiByZXNlYXJjaCBkYXRhPC90aXRsZT48ZGVzYyBpZD0iZGVzYyI+Rm91ciBwcmluY2lwbGVzIGZvciByZXNwb25zaWJsZSBkYXRhIHN0ZXdhcmRzaGlwLiBGIOKAlCBGSU5EQUJMRTogQSBjbGVhciBkYXRhc2V0IG5hbWUsIGRlc2NyaXB0aW9uIGFuZCBpZGVudGlmaWVyLjsgQSDigJQgQUNDRVNTSUJMRTogQSBkZWZpbmVkIGFjY2VzcyBwcm9jZWR1cmUsIHdpdGggYXV0aG9yaXphdGlvbiBpZiBuZWVkZWQuOyBJIOKAlCBJTlRFUk9QRVJBQkxFOiBDb25zaXN0ZW50IG1lYW5pbmdzIGFuZCBmb3JtYXRzIGZvciBjb21wYXRpYmxlIGRhdGFzZXRzLjsgUiDigJQgUkVVU0FCTEU6IERvY3VtZW50ZWQgbWV0aG9kcywgc291cmNlLCBsaW1pdGF0aW9ucyBhbmQgdXNlIGNvbmRpdGlvbnMuPC9kZXNjPg0KPHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNTY1IiByeD0iMjAiIGZpbGw9IiNmNWY3ZjUiLz4NCjx0ZXh0IHg9IjQwIiB5PSI1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjM0IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMTUzNjNiIj5GQUlSIHJlc2VhcmNoIGRhdGE8L3RleHQ+DQo8dGV4dCB4PSI0MCIgeT0iODkiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzQ5NjA2NCI+Rm91ciBwcmluY2lwbGVzIGZvciByZXNwb25zaWJsZSBkYXRhIHN0ZXdhcmRzaGlwPC90ZXh0Pg0KPHJlY3QgeD0iNDAuMCIgeT0iMTIwIiB3aWR0aD0iNTUxLjAiIGhlaWdodD0iMTU2IiByeD0iMTIiIGZpbGw9IndoaXRlIiBzdHJva2U9IiNjNGQzZDAiIHN0cm9rZS13aWR0aD0iMiIvPg0KPHRleHQgeD0iNTguMCIgeT0iMTU0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMxNzY5NWYiPkYg4oCUIEZJTkRBQkxFPC90ZXh0Pg0KPHRleHQgeD0iNTguMCIgeT0iMTkwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPkEgY2xlYXIgZGF0YXNldCBuYW1lLDwvdGV4dD4NCjx0ZXh0IHg9IjU4LjAiIHk9IjIxNyIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5kZXNjcmlwdGlvbiBhbmQgaWRlbnRpZmllci48L3RleHQ+DQo8cmVjdCB4PSI2MDkuMCIgeT0iMTIwIiB3aWR0aD0iNTUxLjAiIGhlaWdodD0iMTU2IiByeD0iMTIiIGZpbGw9IndoaXRlIiBzdHJva2U9IiNjNGQzZDAiIHN0cm9rZS13aWR0aD0iMiIvPg0KPHRleHQgeD0iNjI3LjAiIHk9IjE1NCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMTc2OTVmIj5BIOKAlCBBQ0NFU1NJQkxFPC90ZXh0Pg0KPHRleHQgeD0iNjI3LjAiIHk9IjE5MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5BIGRlZmluZWQgYWNjZXNzIHByb2NlZHVyZSw8L3RleHQ+DQo8dGV4dCB4PSI2MjcuMCIgeT0iMjE3IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMyNjNiNDIiPndpdGggYXV0aG9yaXphdGlvbiBpZiBuZWVkZWQuPC90ZXh0Pg0KPHJlY3QgeD0iNDAuMCIgeT0iMjk0IiB3aWR0aD0iNTUxLjAiIGhlaWdodD0iMTU2IiByeD0iMTIiIGZpbGw9IndoaXRlIiBzdHJva2U9IiNjNGQzZDAiIHN0cm9rZS13aWR0aD0iMiIvPg0KPHRleHQgeD0iNTguMCIgeT0iMzI4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMxNzY5NWYiPkkg4oCUIElOVEVST1BFUkFCTEU8L3RleHQ+DQo8dGV4dCB4PSI1OC4wIiB5PSIzNjQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+Q29uc2lzdGVudCBtZWFuaW5ncyBhbmQgZm9ybWF0czwvdGV4dD4NCjx0ZXh0IHg9IjU4LjAiIHk9IjM5MSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5mb3IgY29tcGF0aWJsZSBkYXRhc2V0cy48L3RleHQ+DQo8cmVjdCB4PSI2MDkuMCIgeT0iMjk0IiB3aWR0aD0iNTUxLjAiIGhlaWdodD0iMTU2IiByeD0iMTIiIGZpbGw9IndoaXRlIiBzdHJva2U9IiNjNGQzZDAiIHN0cm9rZS13aWR0aD0iMiIvPg0KPHRleHQgeD0iNjI3LjAiIHk9IjMyOCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMTc2OTVmIj5SIOKAlCBSRVVTQUJMRTwvdGV4dD4NCjx0ZXh0IHg9IjYyNy4wIiB5PSIzNjQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzI2M2I0MiI+RG9jdW1lbnRlZCBtZXRob2RzLCBzb3VyY2UsPC90ZXh0Pg0KPHRleHQgeD0iNjI3LjAiIHk9IjM5MSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjMjYzYjQyIj5saW1pdGF0aW9ucyBhbmQgdXNlIGNvbmRpdGlvbnMuPC90ZXh0Pg0KPHRleHQgeD0iNDAiIHk9IjUzNyIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjNDk2MDY0Ij5GQUlSIGRvZXMgbm90IG1lYW4gb3BlbiB0byBldmVyeW9uZS4gQ29udHJvbGxlZCBhY2Nlc3MgY2FuIGJlIGFwcHJvcHJpYXRlLjwvdGV4dD4NCjwvc3ZnPg==",r={id:"RK-2026-004",title:"Big Data in Food and Health Sciences: From Scientific Observations to Useful Evidence",date:"2026-11-30",tags:["#BigData","#FoodScience","#ResearchData","#DataQuality"],type:"report",template:"standard",readTime:"22 min",author:{name:"RK Patel",role:"Microbiologist",avatar:"https://github.com/RKPatel-1996.png",affiliation:"Gujarat University"},excerpt:"Learn what food and health data represent, when a dataset becomes a big-data problem, and how quality, governance and standards shape scientific use.",content:`
<article>
<p>Imagine that a nutrition researcher wants to understand the relationship between breakfast habits and blood glucose. The researcher records what participants eat, measures their blood glucose and notes when the measurements are taken. A food scientist investigating the same breakfast might instead measure its carbohydrate content, moisture or microbial quality. Both are collecting data, but the data describe different things and answer different questions.</p>
<p>The <a href="/AI_ML_food_science/articles/RK-2026-003">previous article on machine learning</a> explained how examples are used to fit a model. Before building such a model, however, we need to understand those examples. What do they represent? How were they collected? Can they be combined with other records? And are we allowed to use them for the proposed research?</p>
<p>These questions become especially important when data are collected from thousands of people, laboratories, hospitals or digital devices.</p>
<h2>Learning objectives</h2>
<p>After reading this article, you should be able to explain what scientific data are, recognize common forms and sources of food and health data, describe what makes a big-data problem, distinguish data-governance policies from technical standards, and assess whether a dataset is suitable for a research or AI application.</p>
<h2>1. What is data?</h2>
<p>Suppose you measure the pH of a milk sample in your laboratory and obtain a reading of 6.7. When you record the reading, you create a piece of data. A photograph of a microbial culture, a participant's answer to a dietary question and the name of a food ingredient can also be data. Data are recorded representations of observations, measurements, responses or events that can be examined or processed.</p>
<p>Consider what happens when the pH of the same milk sample is measured again after storage. Two readings may show a decrease. That comparison gives you information about a change in acidity. Explaining why the change occurred requires scientific interpretation and possibly further experiments. The recorded observations do not, by themselves, establish the cause.</p>
<figure class="science-figure" data-clean-src="${e}" data-id="FIG-1"><img alt="Three stages: record a measurement, compare measurements, interpret the change with scientific evidence." src="${e}"/><figcaption>Figure 1. From data to scientific interpretation. The readings shown are hypothetical; a change in pH alone does not establish a particular biological mechanism.</figcaption></figure>

<p>A number such as <code>6.7</code> is difficult to use without knowing what it represents. Was it a pH reading, a mass in grams or a concentration? The information describing a measurement—such as sample identity, units where applicable, date, instrument and method—is called <strong>metadata</strong>. Good metadata helps another researcher understand what was measured and how to interpret the record.</p>
<h2>2. What kinds of data are used in food and health sciences?</h2>
<p>Return to the breakfast example. The food scientist may analyse the meal in a laboratory, while the nutrition researcher records consumption and measures health-related variables. A public-health researcher might examine breakfast habits across a district. The subject of the observation changes with the research question.</p>
<table class="science-table" data-id="rk004-table-01"><caption>Table 1: Research areas and the types of food and health data they use.</caption>
<thead>
<tr>
<th>Research area</th>
<th>Examples of data</th>
<th>A question the data may help answer</th>
</tr>
</thead>
<tbody>
<tr>
<td>Food composition</td>
<td>Protein, fat, fibre, vitamins and minerals</td>
<td>What nutrients are present in this food?</td>
</tr>
<tr>
<td>Dietary assessment</td>
<td>Foods eaten, portion sizes, meal times</td>
<td>What did the participant consume?</td>
</tr>
<tr>
<td>Food microbiology and safety</td>
<td>Microbial counts, organism identity, contaminant concentrations</td>
<td>Does the sample meet a specified safety criterion?</td>
</tr>
<tr>
<td>Food processing and quality</td>
<td>Temperature, storage time, moisture, texture</td>
<td>How does processing affect product quality?</td>
</tr>
<tr>
<td>Sensory science</td>
<td>Preference scores, taste descriptions</td>
<td>How do participants respond to a product?</td>
</tr>
<tr>
<td>Clinical and nutritional health</td>
<td>Blood glucose, haemoglobin, height, weight, diagnoses</td>
<td>How does nutritional or health status vary?</td>
</tr>
<tr>
<td>Population health</td>
<td>Survey responses, disease prevalence, demographic indicators</td>
<td>Which groups experience a particular health problem?</td>
</tr>
<tr>
<td>Molecular research</td>
<td>DNA sequences, gene expression, metabolite profiles</td>
<td>Which biological patterns are associated with a condition?</td>
</tr>
</tbody>
</table>
<p>These areas can intersect. For example, a study of dietary intake and anaemia might require dietary records, food-composition values and haemoglobin measurements. To study relationships at the individual level, the dietary and health records must refer to the same participants at appropriate times. A collection of unrelated food and health measurements is not automatically a usable combined dataset.</p>
<h3>How can these data be represented?</h3>
<p>The same scientific subject can be recorded in several forms. A banana sample may have a measured mass, a ripeness category, a written description and a photograph. Each representation captures something different.</p>
<table class="science-table" data-id="rk004-table-02"><caption>Table 2: Forms in which scientific data may be recorded.</caption>
<thead>
<tr>
<th>Form</th>
<th>Familiar example</th>
</tr>
</thead>
<tbody>
<tr>
<td>Quantitative: numerical amounts or counts</td>
<td>Sample mass, glucose concentration, colony count</td>
</tr>
<tr>
<td>Categorical: groups or labels</td>
<td>Food variety, blood group, detected/not detected</td>
</tr>
<tr>
<td>Ordinal: ordered categories</td>
<td>Low, medium and high acceptability</td>
</tr>
<tr>
<td>Free text</td>
<td>A description of a meal or a clinical note</td>
</tr>
<tr>
<td>Images, audio and video</td>
<td>Food photographs, microscopy images, recorded interviews</td>
</tr>
</tbody>
</table>
<p>Ordinal data are a particular kind of categorical data: the order matters, but the distance between categories is not necessarily equal. A rating of 4 does not automatically represent twice the acceptability of a rating of 2.</p>
<p>A separate distinction concerns <strong>organization</strong>. A spreadsheet with defined columns is structured data. A digital instrument record with named fields and optional sections may be semi-structured. A collection of photographs or free-text notes is often called unstructured data because its main content is not already arranged into a fixed table of variables. These categories describe organization, not scientific quality. A photograph may be highly informative even though it is not a spreadsheet.</p>
<figure class="science-figure" data-clean-src="${a}" data-id="FIG-2"><img alt="Examples of structured, semi-structured and unstructured data." src="${a}"/><figcaption>Figure 2. Different representations may require different methods of preparation and analysis.</figcaption></figure>

<h2>3. When does ordinary data become big data?</h2>
<p>Imagine a study with 30 participants whose meal records and body measurements are entered into a spreadsheet. A researcher can inspect the records and perform the planned analysis with ordinary statistical tools.</p>
<p>Now imagine a multi-centre study collecting meal photographs, repeated blood tests and continuous glucose readings from a much larger population. New measurements arrive throughout the day. Images and numerical records have to be stored, matched and analysed together. A single spreadsheet may no longer be a practical way to manage the work.</p>
<p>The term <strong>big data</strong> describes data-intensive problems whose scale, diversity, rate of generation or changing characteristics require computational systems capable of expanding to meet those demands. NIST emphasizes volume, variety, velocity and variability together with the need for scalable methods.<sup><a href="#ref1">1</a></sup> There is no universal number of rows or file size at which a dataset suddenly becomes big data. A large collection of straightforward records may be easier to manage than a smaller collection of complex images and continuous sensor streams.</p>
<p>A common teaching approach is to examine five characteristics, often called the five Vs. These are useful questions to ask, not a compulsory checklist or a universal technical definition.</p>
<table class="science-table" data-id="rk004-table-03"><caption>Table 3: Five questions used to describe big data.</caption>
<thead>
<tr>
<th>Characteristic</th>
<th>Question</th>
<th>Food or health example</th>
</tr>
</thead>
<tbody>
<tr>
<td>Volume</td>
<td>How much data is collected?</td>
<td>Millions of food or health records</td>
</tr>
<tr>
<td>Velocity</td>
<td>How rapidly does new data arrive?</td>
<td>Repeated readings from glucose sensors</td>
</tr>
<tr>
<td>Variety</td>
<td>What different forms are present?</td>
<td>Meal images, laboratory results and clinical notes</td>
</tr>
<tr>
<td>Veracity</td>
<td>How trustworthy are the records?</td>
<td>Missing meals or inaccurate reported portions</td>
</tr>
<tr>
<td>Value</td>
<td>What useful question can the data help answer?</td>
<td>Studying patterns associated with nutritional risk</td>
</tr>
</tbody>
</table>
<p>Variability, also emphasized by NIST, concerns changes in the rate or characteristics of incoming data. For example, food-safety monitoring may generate a sudden increase in records during an outbreak.</p>
<figure class="science-figure" data-clean-src="${t}" data-id="FIG-3"><img alt="Five questions about big data: amount, speed, variety, trustworthiness and usefulness." src="${t}"/><figcaption>Figure 3. The five-V teaching framework. The characteristics are not thresholds for identifying big data.</figcaption></figure>

<p>Big data and artificial intelligence are related, but they are not the same thing. A large national survey can be analysed with conventional statistics. A machine-learning model can sometimes be trained on a modest, carefully designed dataset. The choice of method depends on the research question and the evidence available.</p>
<h2>4. Where can a researcher obtain food and health data?</h2>
<p>You do not always have to collect every measurement yourself. Existing datasets may provide reference values, population indicators or research observations. However, they were collected for particular purposes, and you must check whether those purposes are compatible with your own question.</p>
<table class="science-table" data-id="rk004-table-04"><caption>Table 4: Food and health data resources and checks before use.</caption>
<thead>
<tr>
<th>Resource</th>
<th>What it offers</th>
<th>What to check before use</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="https://www.nin.res.in/ebooks/IFCT2017.pdf" rel="noopener noreferrer" target="_blank">Indian Food Composition Tables (IFCT 2017)</a>, ICMR–NIN<sup><a href="#ref2">2</a></sup></td>
<td>Nutrient-composition reference values for Indian foods</td>
<td>Food identity, preparation state, units and coverage</td>
</tr>
<tr>
<td><a href="https://fdc.nal.usda.gov/" rel="noopener noreferrer" target="_blank">USDA FoodData Central</a><sup><a href="#ref3">3</a></sup></td>
<td>Several food-composition datasets, including foods reported in US dietary surveys</td>
<td>Which dataset and food entry are appropriate for the local context</td>
</tr>
<tr>
<td><a href="https://www.iipsindia.ac.in/content/national-family-health-survey" rel="noopener noreferrer" target="_blank">National Family Health Survey (NFHS)</a><sup><a href="#ref4">4</a></sup></td>
<td>Large-scale Indian population surveys covering nutrition, anaemia and other health indicators</td>
<td>Survey round, study population, sampling design and access conditions</td>
</tr>
<tr>
<td><a href="https://data.who.int/" rel="noopener noreferrer" target="_blank">WHO Data</a><sup><a href="#ref5">5</a></sup></td>
<td>Health indicators and related documentation</td>
<td>Indicator definitions, population, reporting year and estimation methods</td>
</tr>
<tr>
<td>Electronic health records</td>
<td>Clinical records created during care</td>
<td>Authorization, ethics requirements, completeness and suitability for research</td>
</tr>
</tbody>
</table>
<p>A food-composition table tells us about the composition of foods, not what a particular person actually ate. A national survey may help describe a population but may not answer every individual-level question. Likewise, hospital records represent people who received care and may not represent the general population.</p>
<p>Before combining sources, check that definitions and units match. For example, a nutrient value reported for 100 g of raw food cannot simply be treated as the value for 100 g of cooked food. Cooking changes the mass and sometimes the nutrient content. FAO/INFOODS provides guidance on matching food descriptions and harmonizing composition values.<sup><a href="#ref6">6</a></sup></p>
<h2>5. Are there rules for collecting and using data?</h2>
<p>Suppose two students are conducting projects. One measures moisture in flour samples. The other records identifiable dietary histories and blood-test results from participants. Both must keep accurate records and follow the approved research protocol. The second student has additional responsibilities because the records concern people and could cause harm if disclosed or misused.</p>
<p>Food-sample data may also be confidential, commercially sensitive or linked to identifiable people. Therefore the distinction is not simply between food data and health data, but between the nature of the records, the circumstances of collection and the intended use.</p>
<p>In India, several frameworks are relevant. They serve different purposes; a law, an ethical guideline and a laboratory method are not interchangeable.</p>
<table class="science-table" data-id="rk004-table-05"><caption>Table 5: Frameworks relevant to food and health data in India.</caption>
<thead>
<tr>
<th>Framework</th>
<th>Relevance to a student researcher</th>
</tr>
</thead>
<tbody>
<tr>
<td>Digital Personal Data Protection (DPDP) Act, 2023 and Rules, 2025<sup><a href="#ref7">7</a>, <a href="#ref8">8</a>, <a href="#ref9">9</a></sup></td>
<td>Establish a legal framework for digital personal-data processing, with phased commencement and conditions or exceptions that must be checked for the particular activity.</td>
</tr>
<tr>
<td>ICMR National Ethical Guidelines, 2017<sup><a href="#ref10">10</a></sup></td>
<td>Guide research involving human participants, including ethics review, consent and confidentiality.</td>
</tr>
<tr>
<td>ICMR Ethical Guidelines for AI in Biomedical Research and Healthcare, 2023<sup><a href="#ref11">11</a></sup></td>
<td>Address responsible development and use of AI in biomedical and healthcare settings.</td>
</tr>
<tr>
<td>Ayushman Bharat Digital Mission (ABDM) Health Data Management Policy<sup><a href="#ref12">12</a></sup></td>
<td>Addresses data governance within India's ABDM digital-health ecosystem; it is not a universal policy for all food research.</td>
</tr>
<tr>
<td>FSSAI manuals and methods of analysis<sup><a href="#ref13">13</a></sup></td>
<td>Support standardized food testing; applicable methods and laboratory requirements should be checked for regulatory work.</td>
</tr>
<tr>
<td>WHO Data Principles<sup><a href="#ref14">14</a></sup></td>
<td>Guide WHO's data governance and offer a useful international example; they are not an Indian statute.</td>
</tr>
</tbody>
</table>
<p>As of 30 November 2026, India's DPDP Act and Rules have phased commencement. Under the November 2025 notifications, many substantive provisions are scheduled to commence eighteen months after publication, in May 2027.<sup><a href="#ref8">8</a>, <a href="#ref9">9</a></sup> Do not interpret that transition as permission to disregard existing privacy duties, ethics approvals, institutional rules or applicable law. Check the current requirements with your institution before starting a project.</p>
<h3>What should a student do in practice?</h3>
<p>Before collecting personal data, define the purpose, determine which variables are necessary, and seek the required institutional and ethics approvals. Obtain consent where required by the applicable protocol and law. Explain how records will be used, who may access them and whether they may be shared. Use appropriate secure storage and keep direct identifiers separate when the study permits it. A coded participant ID reduces direct exposure of identity, but the records may still be identifiable through a linkage key or other information.</p>
<p>Do not upload identifiable dietary histories, laboratory reports or patient photographs to a public AI tool merely because it can analyse them. Permission to participate in a study does not automatically authorize every later use of the data. Consult the relevant ethics committee or data custodian when secondary use is proposed.</p>
<p>For non-personal laboratory research, keep original observations, sample identifiers, analytical methods and a traceable record of corrections. Never silently replace an unexpected reading to make the results look cleaner.</p>
<h2>6. Is there an agreed standard for scientific data?</h2>
<p>Consider two laboratories measuring the nutrient content of similar food samples. One reports protein in grams per 100 g of edible food; another reports it per 100 g of dry matter. Both values can be legitimate, but comparing the numbers directly would be misleading. Standardization helps researchers understand how observations were produced and whether they can be compared.</p>
<p>There is no single standard for every kind of food and health data. Some frameworks address documentation, others define classifications, laboratory procedures or how electronic records are exchanged.</p>
<table class="science-table" data-id="rk004-table-06"><caption>Table 6: Standards and principles for documenting and exchanging data.</caption>
<thead>
<tr>
<th>Framework or standard</th>
<th>What it helps achieve</th>
</tr>
</thead>
<tbody>
<tr>
<td>FAO/INFOODS guidelines<sup><a href="#ref6">6</a></sup></td>
<td>Consistent food descriptions, nutrient identification, units and food-composition matching</td>
</tr>
<tr>
<td>FSSAI analytical methods<sup><a href="#ref13">13</a></sup></td>
<td>Standardized approaches to relevant food tests</td>
</tr>
<tr>
<td>WHO International Classification of Diseases (ICD)<sup><a href="#ref15">15</a></sup></td>
<td>Consistent classification and reporting of diseases and related health conditions</td>
</tr>
<tr>
<td>HL7 FHIR<sup><a href="#ref16">16</a></sup></td>
<td>Exchange of healthcare information electronically between compatible systems</td>
</tr>
<tr>
<td>FAIR principles<sup><a href="#ref17">17</a></sup></td>
<td>Better discovery, access, interoperability and reuse of research data</td>
</tr>
</tbody>
</table>
<p>For a student preparing research data, FAIR is a useful starting point. It stands for <strong>Findable, Accessible, Interoperable and Reusable</strong>.</p>
<figure class="science-figure" data-clean-src="${i}" data-id="FIG-4"><img alt="Four FAIR principles with examples of a documented research dataset." src="${i}"/><figcaption>Figure 4. FAIR principles applied to a food-science dataset. FAIR does not require unrestricted public access.</figcaption></figure>

<p>A findable dataset has a clear name, description and suitable identifier. An accessible dataset has an established way to request or obtain it, possibly with authorization. An interoperable dataset uses sufficiently consistent definitions and formats to be understood alongside other compatible data. A reusable dataset includes documentation of its source, methods, limitations and conditions of use. FAIR also emphasizes that both people and computational systems should be able to work with the information.<sup><a href="#ref17">17</a></sup> Sensitive participant records may be FAIR while remaining under controlled access.</p>
<p>A simple practical starting point is a <strong>data dictionary</strong>: a document explaining each field, its meaning, units, allowed values and how missing observations are represented. For example, define <code>glucose_mg_dl</code> as a blood-glucose measurement in mg/dL and record whether it is fasting or post-meal in a separate field. A blank or unavailable reading should not be entered as zero.</p>
<h2>7. Does more data produce better science?</h2>
<p>Suppose two teams want to develop a model to estimate dietary intake. Team A has 100,000 meal records but cannot establish the quantities eaten or how the entries were obtained. Team B has 2,000 records with documented portion measurements and verified food identities. Which dataset would you choose?</p>
<p>There is not enough information to make a final decision. Team B has advantages in measurement quality, but its sample might cover only a few foods or a narrow population. Team A may have useful breadth, but unknown measurement errors could undermine its usefulness for estimating intake. Neither size nor documentation alone guarantees suitability.</p>
<p>Before handing data to an ML specialist, ask what one record represents; whether measurements and labels are trustworthy; whether the intended foods, people and settings are represented; whether missing or repeated observations are documented; whether data use is authorized; and how performance will be checked on independent cases.</p>
<p>The role of big data is to provide opportunities to investigate relationships at a scale that would otherwise be difficult. It does not remove the need for sound sampling, valid measurements, scientific interpretation or careful evaluation. An association between a dietary pattern and a health outcome is not, by itself, evidence that changing the diet will change the outcome.</p>
<h2>8. Try it yourself: design a small research dataset</h2>
<p>Choose a question: <strong>Does the recorded breakfast pattern relate to a measured health indicator?</strong> Use invented records to draft the dataset structure.</p>
<ol>
<li>Identify the research question and the unit of observation (for example, a participant at a particular visit).</li>
<li>List five or more variables, their units or categories, and how each would be collected. Include the visit date or relevant measurement timing.</li>
<li>Explain how dietary records and health measurements would be linked without exposing names.</li>
<li>Identify which records are personal data and what approvals or safeguards would be required in a real study.</li>
<li>Explain how the project might change if it expanded to thousands of participants with repeated measurements.</li>
<li>Choose one relevant guideline or standard and explain what practical problem it solves.</li>
</ol>
<p><strong>Reflect:</strong> If a dataset is available online, does that automatically make it suitable or permissible for any AI project? Explain your answer using data quality, study purpose and conditions of access.</p>
<h2>In brief</h2>
<p>Data are the recorded observations and measurements from which researchers develop information and evidence. In food and health sciences, these records may describe food samples, dietary behaviour, clinical measurements or whole populations. Big data introduces challenges of scale, speed and diversity, but scientific usefulness still depends on trustworthy measurements and a suitable research question. Laws, ethical guidelines and technical standards help researchers manage different aspects of data responsibly. Before asking a model to learn from data, understand what the data represent, whether they can answer the question and whether you are authorized to use them.</p>
<h2>References</h2>
<ol id="references">
<li id="ref1">NIST. <a href="https://csrc.nist.gov/glossary/term/big_data" rel="noopener noreferrer" target="_blank">Big Data — CSRC Glossary</a>, drawing on NIST SP 1500-1r2.</li>
<li id="ref2">ICMR–National Institute of Nutrition. <a href="https://www.nin.res.in/ebooks/IFCT2017.pdf" rel="noopener noreferrer" target="_blank">Indian Food Composition Tables (2017)</a>.</li>
<li id="ref3">USDA. <a href="https://fdc.nal.usda.gov/data-documentation/" rel="noopener noreferrer" target="_blank">FoodData Central: Data Type Documentation</a>.</li>
<li id="ref4">International Institute for Population Sciences. <a href="https://www.iipsindia.ac.in/content/national-family-health-survey" rel="noopener noreferrer" target="_blank">National Family Health Survey</a>.</li>
<li id="ref5">WHO. <a href="https://data.who.int/about/data" rel="noopener noreferrer" target="_blank">About data at WHO</a>.</li>
<li id="ref6">FAO/INFOODS. <a href="https://www.fao.org/infoods/infoods/standards-guidelines/en/" rel="noopener noreferrer" target="_blank">Standards and Guidelines</a>.</li>
<li id="ref7">Government of India. <a href="https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf" rel="noopener noreferrer" target="_blank">Digital Personal Data Protection Act, 2023</a>.</li>
<li id="ref8">Government of India, MeitY. <a href="https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf" rel="noopener noreferrer" target="_blank">Commencement notification G.S.R. 843(E), 13 November 2025</a>.</li>
<li id="ref9">Government of India. <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf" rel="noopener noreferrer" target="_blank">Digital Personal Data Protection Rules, 2025, G.S.R. 846(E)</a>; <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655&amp;lang=1&amp;reg=3" rel="noopener noreferrer" target="_blank">implementation overview, Press Information Bureau</a>.</li>
<li id="ref10">ICMR. <a href="https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/ICMR_Ethical_Guidelines_2017.pdf" rel="noopener noreferrer" target="_blank">National Ethical Guidelines for Biomedical and Health Research Involving Human Participants (2017)</a>.</li>
<li id="ref11">ICMR. <a href="https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare" rel="noopener noreferrer" target="_blank">Ethical Guidelines for Application of Artificial Intelligence in Biomedical Research and Healthcare (2023)</a>.</li>
<li id="ref12">National Portal of India. <a href="https://www.india.gov.in/category/health-wellness/subcategory/health-care-promotion-products/details/health-data-management-policy-of-ayushman-bharat-digital-mission-abdm" rel="noopener noreferrer" target="_blank">Health Data Management Policy of Ayushman Bharat Digital Mission</a>.</li>
<li id="ref13">FSSAI. <a href="https://fssai.gov.in/food-testing/manuals-methods-analysis" rel="noopener noreferrer" target="_blank">Manuals and Methods of Analysis</a>.</li>
<li id="ref14">WHO. <a href="https://www.who.int/data/principles" rel="noopener noreferrer" target="_blank">Data Principles</a>.</li>
<li id="ref15">WHO. <a href="https://www.who.int/standards/classifications/classification-of-diseases/" rel="noopener noreferrer" target="_blank">International Classification of Diseases</a>.</li>
<li id="ref16">HL7 International. <a href="https://www.hl7.org/fhir/overview.html" rel="noopener noreferrer" target="_blank">FHIR Overview</a>.</li>
<li id="ref17">Wilkinson MD et al. <a href="https://doi.org/10.1038/sdata.2016.18" rel="noopener noreferrer" target="_blank">The FAIR Guiding Principles for scientific data management and stewardship</a>. <em>Scientific Data</em> 3, 160018 (2016).</li>
</ol>

</article>
  `};export{r as default};
