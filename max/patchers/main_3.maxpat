{
	"patcher" : 	{
		"fileversion" : 1,
		"appversion" : 		{
			"major" : 9,
			"minor" : 0,
			"revision" : 9,
			"architecture" : "x64",
			"modernui" : 1
		}
,
		"classnamespace" : "box",
		"rect" : [ 183.0, 109.0, 954.0, 708.0 ],
		"openinpresentation" : 1,
		"gridsize" : [ 15.0, 15.0 ],
		"boxes" : [ 			{
				"box" : 				{
					"id" : "obj-15",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 371.0, 19.0, 42.0, 22.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 685.0, 75.0, 42.0, 22.0 ],
					"text" : "reload"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-13",
					"linecount" : 3,
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 743.0, 532.0, 50.0, 49.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 174.0, 500.0, 291.0, 22.0 ],
					"text" : "testine/testinaH 0"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-39",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 1203.0, 97.0, 57.0, 22.0 ],
					"text" : "tosymbol"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-37",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 1155.0, -18.0, 87.0, 22.0 ],
					"text" : "loadmess path"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-14",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 5,
					"outlettype" : [ "", "", "", "", "" ],
					"patching_rect" : [ 1203.0, 59.0, 261.0, 22.0 ],
					"text" : "regexp max/patchers/ @substitute ui/index.html"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-33",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 1203.0, 130.0, 95.0, 22.0 ],
					"text" : "prepend readfile"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-3",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 2,
					"outlettype" : [ "", "" ],
					"patching_rect" : [ 1155.0, 19.0, 67.0, 22.0 ],
					"save" : [ "#N", "thispatcher", ";", "#Q", "end", ";" ],
					"text" : "thispatcher"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-23",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "bang" ],
					"patching_rect" : [ 992.0, -18.0, 58.0, 22.0 ],
					"text" : "loadbang"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-19",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 865.0, 45.0, 116.0, 22.0 ],
					"text" : "url www.google.com"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-17",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 992.0, 13.0, 143.0, 22.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 992.0, 13.0, 143.0, 22.0 ],
					"text" : "/user-interface/index.html"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-16",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 992.0, 45.0, 95.0, 22.0 ],
					"text" : "prepend readfile"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-4",
					"maxclass" : "attrui",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"parameter_enable" : 0,
					"patching_rect" : [ 655.0, 601.0, 150.0, 22.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 19.0, 500.0, 150.0, 22.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-35",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 591.0, 536.0, 71.0, 22.0 ],
					"text" : "fromsymbol"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-28",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 591.0, 505.0, 57.0, 22.0 ],
					"text" : "tosymbol"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-59",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 2,
					"outlettype" : [ "signal", "signal" ],
					"patching_rect" : [ 23.0, 453.0, 55.0, 22.0 ],
					"text" : "adc~ 1 2"
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.176470588235294, 0.956862745098039, 1.0, 0.37 ],
					"id" : "obj-351",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 1.0, 0.082352941176471, 0.972549019607843, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 479.0, 2446.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2088.636343717575073, 390.227270841598511, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.176470588235294, 0.956862745098039, 1.0, 0.37 ],
					"id" : "obj-350",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 1.0, 0.082352941176471, 0.972549019607843, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 549.0, 2406.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2170.454524755477905, 324.318180561065674, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.176470588235294, 0.956862745098039, 1.0, 0.37 ],
					"id" : "obj-349",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 1.0, 0.082352941176471, 0.972549019607843, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 549.0, 2475.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2170.454524755477905, 476.590906381607056, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.176470588235294, 0.956862745098039, 1.0, 0.37 ],
					"id" : "obj-348",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 1.0, 0.082352941176471, 0.972549019607843, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 405.0, 2475.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2013.636344432830811, 476.590906381607056, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.176470588235294, 0.956862745098039, 1.0, 0.37 ],
					"id" : "obj-347",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 1.0, 0.082352941176471, 0.972549019607843, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 405.0, 2406.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2013.636344432830811, 324.318180561065674, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.290196, 0.309804, 0.301961, 1.0 ],
					"id" : "obj-339",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 0.952941176470588, 0.619607843137255, 0.67843137254902, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 606.0, 2499.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2274.999978303909302, 476.590906381607056, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.290196, 0.309804, 0.301961, 1.0 ],
					"id" : "obj-340",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 0.952941176470588, 0.619607843137255, 0.67843137254902, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 352.0, 2391.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1920.454527139663696, 283.409090042114258, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.290196, 0.309804, 0.301961, 1.0 ],
					"id" : "obj-341",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 0.952941176470588, 0.619607843137255, 0.67843137254902, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 405.0, 2537.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2027.272707939147949, 576.590905427932739, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.290196, 0.309804, 0.301961, 1.0 ],
					"id" : "obj-342",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 0.952941176470588, 0.619607843137255, 0.67843137254902, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 353.0, 2499.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1920.454527139663696, 476.590906381607056, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.290196, 0.309804, 0.301961, 1.0 ],
					"id" : "obj-343",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 0.952941176470588, 0.619607843137255, 0.67843137254902, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 549.0, 2543.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2156.818161249160767, 576.590905427932739, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.290196, 0.309804, 0.301961, 1.0 ],
					"id" : "obj-344",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 0.952941176470588, 0.619607843137255, 0.67843137254902, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 606.0, 2406.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2274.999978303909302, 283.409090042114258, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.290196, 0.309804, 0.301961, 1.0 ],
					"id" : "obj-345",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 0.952941176470588, 0.619607843137255, 0.67843137254902, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 557.0, 2346.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2156.818161249160767, 187.954545497894287, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.290196, 0.309804, 0.301961, 1.0 ],
					"id" : "obj-346",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"oncolor" : [ 0.952941176470588, 0.619607843137255, 0.67843137254902, 1.0 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 405.0, 2346.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2027.272707939147949, 187.954545497894287, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-326",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 557.0, 2686.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2149.999979496002197, 592.499996185302734, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-328",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 557.0, 2195.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2149.999979496002197, 201.590909004211426, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-323",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 405.0, 2686.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2022.727253437042236, 592.499996185302734, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-321",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 405.0, 2195.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2022.727253437042236, 201.590909004211426, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-214",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 227.0, 2528.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1911.363618135452271, 492.499997138977051, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-309",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 737.0, 2528.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2265.909069299697876, 492.499997138977051, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-314",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 647.0, 2612.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2213.636342525482178, 565.227269172668457, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-316",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 479.0, 2757.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2088.636343717575073, 606.136359691619873, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-318",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 302.0, 2612.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1965.909072160720825, 565.227269172668457, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-209",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 161.0, 2423.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1881.818163871765137, 390.227270841598511, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-206",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 227.0, 2331.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1911.363618135452271, 297.045453548431396, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-204",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 812.0, 2423.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2302.272705316543579, 390.227270841598511, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-200",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 737.0, 2331.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2265.909069299697876, 297.045453548431396, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-96",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 647.0, 2261.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2213.636342525482178, 226.590908765792847, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-29",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 479.0, 2121.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2088.636343717575073, 176.590909242630005, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.125490196078431, 0.125490196078431, 0.125490196078431, 0.62 ],
					"id" : "obj-20",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 302.0, 2261.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1965.909072160720825, 226.590908765792847, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"floatoutput" : 1,
					"id" : "obj-24",
					"maxclass" : "slider",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"parameter_enable" : 0,
					"patching_rect" : [ 322.5, 1016.0, 20.0, 140.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1064.0, 230.0, 20.0, 189.0 ],
					"size" : 1.0
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-22",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 322.5, 1161.0, 55.0, 22.0 ],
					"text" : "s master"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-21",
					"linecount" : 3,
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 7.0, 368.5, 150.0, 47.0 ],
					"presentation" : 1,
					"presentation_linecount" : 3,
					"presentation_rect" : [ 315.0, 644.5, 150.0, 47.0 ],
					"text" : "!!! mettere un comando per pulire la memoria, da chiamare alla bisogna",
					"textcolor" : [ 0.882352941176471, 0.243137254901961, 0.149019607843137, 1.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-359",
					"maxclass" : "newobj",
					"numinlets" : 38,
					"numoutlets" : 0,
					"patcher" : 					{
						"fileversion" : 1,
						"appversion" : 						{
							"major" : 9,
							"minor" : 0,
							"revision" : 9,
							"architecture" : "x64",
							"modernui" : 1
						}
,
						"classnamespace" : "box",
						"rect" : [ 59.0, 111.0, 946.0, 678.0 ],
						"gridsize" : [ 15.0, 15.0 ],
						"boxes" : [ 							{
								"box" : 								{
									"id" : "obj-4",
									"maxclass" : "newobj",
									"numinlets" : 1,
									"numoutlets" : 0,
									"patching_rect" : [ 203.0, 298.0, 193.0, 22.0 ],
									"text" : "mc.dac~ 3 2 6 8 4 7 5 1 9 10 12 11"
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-11",
									"index" : 38,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1344.999985454545595, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-10",
									"index" : 37,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1309.999988363636476, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-9",
									"index" : 36,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1274.999991272727357, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-8",
									"index" : 35,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1239.999994181818238, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-7",
									"index" : 34,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1204.999997090909119, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-6",
									"index" : 33,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1170.0, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"id" : "obj-5",
									"maxclass" : "comment",
									"numinlets" : 1,
									"numoutlets" : 0,
									"patching_rect" : [ 1590.0, 854.0, 48.0, 20.0 ],
									"text" : "dummy"
								}

							}
, 							{
								"box" : 								{
									"id" : "obj-3",
									"maxclass" : "newobj",
									"numinlets" : 1,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 104.0, 164.0, 31.0, 22.0 ],
									"text" : "sig~"
								}

							}
, 							{
								"box" : 								{
									"id" : "obj-2",
									"maxclass" : "newobj",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "" ],
									"patching_rect" : [ 104.0, 134.0, 53.0, 22.0 ],
									"text" : "r master"
								}

							}
, 							{
								"box" : 								{
									"id" : "obj-1",
									"maxclass" : "newobj",
									"numinlets" : 2,
									"numoutlets" : 1,
									"outlettype" : [ "multichannelsignal" ],
									"patching_rect" : [ 50.0, 195.0, 73.0, 22.0 ],
									"text" : "mc.*~ 0.001"
								}

							}
, 							{
								"box" : 								{
									"id" : "obj-318",
									"maxclass" : "newobj",
									"numinlets" : 1,
									"numoutlets" : 0,
									"patching_rect" : [ 50.0, 248.0, 627.0, 22.0 ],
									"text" : "mc.dac~ 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38"
								}

							}
, 							{
								"box" : 								{
									"id" : "obj-314",
									"maxclass" : "newobj",
									"numinlets" : 38,
									"numoutlets" : 1,
									"outlettype" : [ "multichannelsignal" ],
									"patching_rect" : [ 50.0, 100.0, 407.5, 22.0 ],
									"text" : "mc.pack~ 38"
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-321",
									"index" : 1,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 50.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-323",
									"index" : 2,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 85.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-326",
									"index" : 3,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 120.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-328",
									"index" : 4,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 155.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-331",
									"index" : 5,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 190.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-332",
									"index" : 6,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 225.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-333",
									"index" : 7,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 260.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-334",
									"index" : 8,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 295.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-335",
									"index" : 9,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 330.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-336",
									"index" : 10,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 365.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-337",
									"index" : 11,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 400.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-338",
									"index" : 12,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 435.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-339",
									"index" : 13,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 470.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-340",
									"index" : 14,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 505.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-341",
									"index" : 15,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 540.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-342",
									"index" : 16,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 575.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-343",
									"index" : 17,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 610.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-344",
									"index" : 18,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 645.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-345",
									"index" : 19,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 680.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-346",
									"index" : 20,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 715.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-347",
									"index" : 21,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 750.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-348",
									"index" : 22,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 785.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-349",
									"index" : 23,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 820.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-350",
									"index" : 24,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 855.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-351",
									"index" : 25,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 890.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-352",
									"index" : 26,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 925.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-353",
									"index" : 27,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 960.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-354",
									"index" : 28,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 995.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-355",
									"index" : 29,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1030.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-356",
									"index" : 30,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1065.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-357",
									"index" : 31,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1100.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-358",
									"index" : 32,
									"maxclass" : "inlet",
									"numinlets" : 0,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 1135.000002909090881, 39.999996097480789, 30.0, 30.0 ]
								}

							}
 ],
						"lines" : [ 							{
								"patchline" : 								{
									"destination" : [ "obj-4", 0 ],
									"source" : [ "obj-1", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 36 ],
									"source" : [ "obj-10", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 37 ],
									"source" : [ "obj-11", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-3", 0 ],
									"source" : [ "obj-2", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-1", 1 ],
									"source" : [ "obj-3", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-1", 0 ],
									"source" : [ "obj-314", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 0 ],
									"source" : [ "obj-321", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 1 ],
									"source" : [ "obj-323", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 2 ],
									"source" : [ "obj-326", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 3 ],
									"source" : [ "obj-328", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 4 ],
									"source" : [ "obj-331", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 5 ],
									"source" : [ "obj-332", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 6 ],
									"source" : [ "obj-333", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 7 ],
									"source" : [ "obj-334", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 8 ],
									"source" : [ "obj-335", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 9 ],
									"source" : [ "obj-336", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 10 ],
									"source" : [ "obj-337", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 11 ],
									"source" : [ "obj-338", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 12 ],
									"source" : [ "obj-339", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 13 ],
									"source" : [ "obj-340", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 14 ],
									"source" : [ "obj-341", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 15 ],
									"source" : [ "obj-342", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 16 ],
									"source" : [ "obj-343", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 17 ],
									"source" : [ "obj-344", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 18 ],
									"source" : [ "obj-345", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 19 ],
									"source" : [ "obj-346", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 20 ],
									"source" : [ "obj-347", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 21 ],
									"source" : [ "obj-348", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 22 ],
									"source" : [ "obj-349", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 23 ],
									"source" : [ "obj-350", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 24 ],
									"source" : [ "obj-351", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 25 ],
									"source" : [ "obj-352", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 26 ],
									"source" : [ "obj-353", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 27 ],
									"source" : [ "obj-354", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 28 ],
									"source" : [ "obj-355", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 29 ],
									"source" : [ "obj-356", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 30 ],
									"source" : [ "obj-357", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 31 ],
									"source" : [ "obj-358", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 32 ],
									"source" : [ "obj-6", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 33 ],
									"source" : [ "obj-7", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 34 ],
									"source" : [ "obj-8", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-314", 35 ],
									"source" : [ "obj-9", 0 ]
								}

							}
 ]
					}
,
					"patching_rect" : [ 43.0, 696.0, 162.0, 22.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 528.0, 43.5, 59.0, 22.0 ],
					"text" : "p dac"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-307",
					"ignoreclick" : 1,
					"maxclass" : "toggle",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "int" ],
					"parameter_enable" : 0,
					"patching_rect" : [ 612.0, 695.0, 24.0, 24.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 588.0, 42.5, 24.0, 24.0 ]
				}

			}
, 			{
				"box" : 				{
					"fontname" : "Barlow Condensed",
					"fontsize" : 32.0,
					"id" : "obj-329",
					"linecount" : 2,
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 2373.0, 648.0, 294.0, 83.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 190.0, 52.0, 311.0, 45.0 ],
					"text" : "Paradigmatic Sound Panner"
				}

			}
, 			{
				"box" : 				{
					"fontname" : "Galata Sans",
					"fontsize" : 100.0,
					"id" : "obj-327",
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 2260.0, 622.0, 501.0, 99.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 19.0, 5.0, 167.0, 99.0 ],
					"text" : "GLOBO"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-324",
					"linecount" : 2,
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 46.0, 1450.0, 150.0, 33.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 25.0, 1630.0, 251.0, 20.0 ],
					"text" : "brutta copia di interfaccia grafica (incompleto)"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-322",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 371.0, 45.0, 267.0, 22.0 ],
					"text" : "url https://redmattre.github.io/Globo_UI_Mockup/"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-223",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 1312.0, 1625.0, 50.0, 22.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2074.666695117950439, 1357.0, 50.0, 22.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-221",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 1343.0, 1556.0, 35.0, 22.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2104.666695117950439, 1287.0, 35.0, 22.0 ],
					"text" : "1 5 6"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-219",
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 1432.0, 1592.0, 121.0, 20.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2194.666695117950439, 1323.0, 121.0, 20.0 ],
					"text" : "list bitwise to number"
				}

			}
, 			{
				"box" : 				{
					"filename" : "converter.js",
					"id" : "obj-202",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 1343.0, 1591.0, 75.0, 22.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2104.666695117950439, 1323.0, 75.0, 22.0 ],
					"saved_object_attributes" : 					{
						"parameter_enable" : 0
					}
,
					"text" : "v8 converter",
					"textfile" : 					{
						"filename" : "converter.js",
						"flags" : 0,
						"embed" : 0,
						"autowatch" : 1
					}

				}

			}
, 			{
				"box" : 				{
					"id" : "obj-217",
					"linecount" : 10,
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 1299.0, 1392.0, 150.0, 141.0 ],
					"presentation" : 1,
					"presentation_linecount" : 10,
					"presentation_rect" : [ 2060.666695117950439, 1123.0, 150.0, 141.0 ],
					"text" : "cassa nel solo gruppo 1 → 1\ncassa nei gruppi 1 e 3 → 1 + 4 = 5\ncassa nei gruppi 2, 5 e 12 → 2 + 16 + 2048 = 2066\ncassa in nessun gruppo, sempre spenta → 0\ncassa in tutti, sempre accesa → 65535"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-212",
					"linecount" : 16,
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 1142.0, 1392.0, 150.0, 221.0 ],
					"presentation" : 1,
					"presentation_linecount" : 16,
					"presentation_rect" : [ 1904.666695117950439, 1123.0, 150.0, 221.0 ],
					"text" : "gruppo 1  ->     1        gruppo 9  ->   256\ngruppo 2  ->     2        gruppo 10 ->   512\ngruppo 3  ->     4        gruppo 11 ->  1024\ngruppo 4  ->     8        gruppo 12 ->  2048\ngruppo 5  ->    16        gruppo 13 ->  4096\ngruppo 6  ->    32        gruppo 14 ->  8192\ngruppo 7  ->    64        gruppo 15 -> 16384\ngruppo 8  ->   128        gruppo 16 -> 32768"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-226",
					"linecount" : 44,
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 42.0, 1281.0, 240.0, 596.0 ],
					"presentation" : 1,
					"presentation_linecount" : 33,
					"presentation_rect" : [ 1449.0, 187.954545497894287, 388.0, 449.0 ],
					"text" : "tailang = lunghezza della coda in GRADI percorsi, non in secondi. L'arco dopo cui la scia scende a -20 dB. 0 = nessuna coda, e disattiva anche holdms e jumpstep.\n\nholdms = quanto ci mette la coda a svanire quando la sorgente e' FERMA. 0 = mai, resta congelata. 250 = evapora subito. Si somma a tailang, non lo sostituisce.\n\nthrAz = quanti gradi di azimuth in un campione fanno un salto invece di un movimento. 5 = solo le vere discontinuita'. 360 = niente e' mai un salto. Sta nel zone reader.\n\nthrEl = come thrAz ma sull'elevation. Basta che una delle due soglie scatti.\n\nstmode 0 = Singola. Somma mono su un punto solo, immagine piu' nitida.\n\nstmode 1 = Paired Min. Due punti a un passo di cassa: la stereofonia piu' stretta che l'impianto sa risolvere.\n\nstmode 2 = Paired Max. Due punti a circa un quadrante: larga ma ancora un oggetto solo.\n\nstmode 3 = Mirrored. Canali simmetrici sull'asse davanti-dietro. Il baricentro resta sul piano mediano e la coppia si apre allontanandosi dal davanti. A 0 e 180 gradi collassa su un punto.\n\nstmode 4 = Opposite. Canali sempre agli antipodi, 180 gradi fissi. Nessuna direzione, massima diffusione.\n\nsphmode = solo per stmode 3 e 4. 0 il secondo canale sta alla stessa altezza, 1 l'altezza si ribalta. Serve solo su sfera piena."
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-218",
					"maxclass" : "newobj",
					"numinlets" : 0,
					"numoutlets" : 1,
					"outlettype" : [ "signal" ],
					"patcher" : 					{
						"fileversion" : 1,
						"appversion" : 						{
							"major" : 9,
							"minor" : 0,
							"revision" : 9,
							"architecture" : "x64",
							"modernui" : 1
						}
,
						"classnamespace" : "box",
						"rect" : [ 59.0, 111.0, 946.0, 678.0 ],
						"gridsize" : [ 15.0, 15.0 ],
						"boxes" : [ 							{
								"box" : 								{
									"comment" : "",
									"id" : "obj-4",
									"index" : 1,
									"maxclass" : "outlet",
									"numinlets" : 1,
									"numoutlets" : 0,
									"patching_rect" : [ 113.0, 136.0, 30.0, 30.0 ]
								}

							}
, 							{
								"box" : 								{
									"id" : "obj-2",
									"maxclass" : "newobj",
									"numinlets" : 2,
									"numoutlets" : 1,
									"outlettype" : [ "bang" ],
									"patching_rect" : [ 46.0, 54.0, 119.0, 22.0 ],
									"text" : "metro 500 @active 1"
								}

							}
, 							{
								"box" : 								{
									"id" : "obj-217",
									"maxclass" : "newobj",
									"numinlets" : 1,
									"numoutlets" : 1,
									"outlettype" : [ "signal" ],
									"patching_rect" : [ 50.0, 100.0, 39.0, 22.0 ],
									"text" : "click~"
								}

							}
 ],
						"lines" : [ 							{
								"patchline" : 								{
									"destination" : [ "obj-217", 0 ],
									"source" : [ "obj-2", 0 ]
								}

							}
, 							{
								"patchline" : 								{
									"destination" : [ "obj-4", 0 ],
									"source" : [ "obj-217", 0 ]
								}

							}
 ]
					}
,
					"patching_rect" : [ 212.0, 514.0, 39.0, 22.0 ],
					"text" : "p"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-210",
					"maxclass" : "gain~",
					"multichannelvariant" : 0,
					"numinlets" : 1,
					"numoutlets" : 2,
					"outlettype" : [ "signal", "" ],
					"parameter_enable" : 0,
					"patching_rect" : [ 212.0, 550.25, 121.0, 59.5 ],
					"presentation" : 1,
					"presentation_rect" : [ 146.0, 561.0, 121.0, 18.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-199",
					"maxclass" : "gain~",
					"multichannelvariant" : 0,
					"numinlets" : 1,
					"numoutlets" : 2,
					"outlettype" : [ "signal", "" ],
					"parameter_enable" : 0,
					"patching_rect" : [ 71.0, 550.25, 121.0, 59.5 ],
					"presentation" : 1,
					"presentation_rect" : [ 19.0, 561.0, 121.0, 18.0 ]
				}

			}
, 			{
				"box" : 				{
					"basictuning" : 440,
					"data" : 					{
						"clips" : [ 							{
								"absolutepath" : "drumLoop.aif",
								"filename" : "drumLoop.aif",
								"filekind" : "audiofile",
								"id" : "u366011051",
								"loop" : 1,
								"content_state" : 								{
									"loop" : 1
								}

							}
 ]
					}
,
					"followglobaltempo" : 0,
					"formantcorrection" : 0,
					"id" : "obj-198",
					"maxclass" : "playlist~",
					"mode" : "basic",
					"numinlets" : 1,
					"numoutlets" : 5,
					"originallength" : [ 0.0, "ticks" ],
					"originaltempo" : 120.0,
					"outlettype" : [ "signal", "signal", "signal", "", "dictionary" ],
					"parameter_enable" : 0,
					"patching_rect" : [ 109.0, 449.0, 150.0, 30.0 ],
					"pitchcorrection" : 0,
					"presentation" : 1,
					"presentation_rect" : [ 19.0, 526.0, 150.0, 30.0 ],
					"quality" : "basic",
					"saved_attribute_attributes" : 					{
						"candicane2" : 						{
							"expression" : ""
						}
,
						"candicane3" : 						{
							"expression" : ""
						}
,
						"candicane4" : 						{
							"expression" : ""
						}
,
						"candicane5" : 						{
							"expression" : ""
						}
,
						"candicane6" : 						{
							"expression" : ""
						}
,
						"candicane7" : 						{
							"expression" : ""
						}
,
						"candicane8" : 						{
							"expression" : ""
						}

					}
,
					"timestretch" : [ 0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-196",
					"linecount" : 12,
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 356.0, 1332.0, 157.0, 167.0 ],
					"text" : "\n\n2) Parametro di threshold per trasferimento potrebbe essere parametrico, basato sull'angolo medio nel setup di speaker. (Però anche discorso velocità da tenere in considerazione su smoothing)\n\n3) ",
					"textcolor" : [ 0.882352941176471, 0.243137254901961, 0.149019607843137, 1.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-195",
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 124.0, 254.0, 53.0, 20.0 ],
					"text" : "distanza"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-194",
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 124.0, 151.0, 66.0, 20.0 ],
					"text" : "elevazione"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-193",
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 124.0, 49.5, 45.0, 20.0 ],
					"text" : "angolo"
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.313725490196078, 0.313725490196078, 0.313725490196078, 0.52 ],
					"id" : "obj-11",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"offcolor" : [ 0.219607843137255, 0.219607843137255, 0.219607843137255, 0.45 ],
					"oncolor" : [ 0.619607843137255, 0.745098039215686, 0.952941176470588, 0.51 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 444.0, 1866.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 861.0, 270.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.313725490196078, 0.313725490196078, 0.313725490196078, 0.52 ],
					"id" : "obj-18",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"offcolor" : [ 0.219607843137255, 0.219607843137255, 0.219607843137255, 0.45 ],
					"oncolor" : [ 0.619607843137255, 0.745098039215686, 0.952941176470588, 0.51 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 394.0, 1920.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 811.0, 324.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.313725490196078, 0.313725490196078, 0.313725490196078, 0.52 ],
					"id" : "obj-86",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"offcolor" : [ 0.219607843137255, 0.219607843137255, 0.219607843137255, 0.45 ],
					"oncolor" : [ 0.619607843137255, 0.745098039215686, 0.952941176470588, 0.51 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 397.0, 1811.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 814.0, 215.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-128",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 367.0, 1774.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 784.0, 178.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-127",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 324.0, 1866.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 741.0, 270.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-126",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 359.0, 1955.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 776.0, 359.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-125",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 439.0, 2000.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 861.0, 404.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.313725490196078, 0.313725490196078, 0.313725490196078, 0.52 ],
					"id" : "obj-54",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"offcolor" : [ 0.219607843137255, 0.219607843137255, 0.219607843137255, 0.45 ],
					"oncolor" : [ 0.619607843137255, 0.745098039215686, 0.952941176470588, 0.51 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 494.0, 1920.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 911.0, 324.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.313725490196078, 0.313725490196078, 0.313725490196078, 0.52 ],
					"id" : "obj-62",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"offcolor" : [ 0.219607843137255, 0.219607843137255, 0.219607843137255, 0.45 ],
					"oncolor" : [ 0.619607843137255, 0.745098039215686, 0.952941176470588, 0.51 ],
					"outlettype" : [ "float" ],
					"patching_rect" : [ 494.0, 1811.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 911.0, 215.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-85",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 524.0, 1955.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 941.0, 359.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-84",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 573.0, 1866.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 990.0, 270.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-83",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 520.0, 1774.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 937.0, 178.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-82",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 444.0, 1739.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 861.0, 143.0, 42.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-32",
					"linecount" : 5,
					"maxclass" : "comment",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 248.0, 1246.0, 151.0, 74.0 ],
					"text" : "cose da far:\n\n- aggiungere sah sulle testine dopo che spegni o accendi i parametri"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-10",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "signal" ],
					"patching_rect" : [ 71.0, 514.0, 38.0, 22.0 ],
					"text" : "pink~"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-9",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "bang" ],
					"patching_rect" : [ 7.0, 15.0, 58.0, 22.0 ],
					"text" : "loadbang"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-7",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 7.0, 253.0, 94.0, 22.0 ],
					"text" : "name diffusori 3"
				}

			}
, 			{
				"box" : 				{
					"buffername" : "diffusori",
					"chanoffset" : 3,
					"id" : "obj-8",
					"ignoreclick" : 1,
					"labels" : 0,
					"maxclass" : "waveform~",
					"numinlets" : 5,
					"numoutlets" : 6,
					"outlettype" : [ "float", "float", "float", "float", "list", "" ],
					"patching_rect" : [ 7.0, 285.0, 256.0, 64.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 472.0, 636.0, 256.0, 64.0 ],
					"ruler" : 0,
					"selectioncolor" : [ 0.92156862745098, 0.709803921568627, 0.329411764705882, 0.0 ],
					"vzoom" : 180.0,
					"waveformcolor" : [ 1.0, 1.0, 1.0, 1.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-6",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 7.0, 150.0, 94.0, 22.0 ],
					"text" : "name diffusori 2"
				}

			}
, 			{
				"box" : 				{
					"buffername" : "diffusori",
					"chanoffset" : 2,
					"id" : "obj-2",
					"ignoreclick" : 1,
					"labels" : 0,
					"maxclass" : "waveform~",
					"numinlets" : 5,
					"numoutlets" : 6,
					"outlettype" : [ "float", "float", "float", "float", "list", "" ],
					"patching_rect" : [ 7.0, 182.0, 256.0, 64.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 472.0, 568.0, 256.0, 64.0 ],
					"ruler" : 0,
					"selectioncolor" : [ 0.92156862745098, 0.709803921568627, 0.329411764705882, 0.0 ],
					"vzoom" : 180.0,
					"waveformcolor" : [ 1.0, 1.0, 1.0, 1.0 ]
				}

			}
, 			{
				"box" : 				{
					"fontname" : "Arial",
					"fontsize" : 13.0,
					"id" : "obj-31",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 7.0, 48.0, 101.0, 23.0 ],
					"text" : "name diffusori 1"
				}

			}
, 			{
				"box" : 				{
					"buffername" : "diffusori",
					"id" : "obj-1",
					"ignoreclick" : 1,
					"labels" : 0,
					"maxclass" : "waveform~",
					"numinlets" : 5,
					"numoutlets" : 6,
					"outlettype" : [ "float", "float", "float", "float", "list", "" ],
					"patching_rect" : [ 7.0, 78.0, 256.0, 64.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 472.0, 500.0, 256.0, 64.0 ],
					"ruler" : 0,
					"selectioncolor" : [ 0.92156862745098, 0.709803921568627, 0.329411764705882, 0.0 ],
					"vzoom" : 180.0,
					"waveformcolor" : [ 1.0, 1.0, 1.0, 1.0 ]
				}

			}
, 			{
				"box" : 				{
					"autosave" : 1,
					"id" : "obj-5",
					"inletInfo" : 					{
						"IOInfo" : [ 							{
								"type" : "signal",
								"index" : 1,
								"tag" : "in1",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 2,
								"tag" : "in2",
								"comment" : ""
							}
 ]
					}
,
					"maxclass" : "newobj",
					"numinlets" : 2,
					"numoutlets" : 67,
					"outletInfo" : 					{
						"IOInfo" : [ 							{
								"type" : "signal",
								"index" : 1,
								"tag" : "out1",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 2,
								"tag" : "out2",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 3,
								"tag" : "out3",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 4,
								"tag" : "out4",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 5,
								"tag" : "out5",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 6,
								"tag" : "out6",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 7,
								"tag" : "out7",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 8,
								"tag" : "out8",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 9,
								"tag" : "out9",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 10,
								"tag" : "out10",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 11,
								"tag" : "out11",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 12,
								"tag" : "out12",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 13,
								"tag" : "out13",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 14,
								"tag" : "out14",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 15,
								"tag" : "out15",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 16,
								"tag" : "out16",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 17,
								"tag" : "out17",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 18,
								"tag" : "out18",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 19,
								"tag" : "out19",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 20,
								"tag" : "out20",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 21,
								"tag" : "out21",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 22,
								"tag" : "out22",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 23,
								"tag" : "out23",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 24,
								"tag" : "out24",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 25,
								"tag" : "out25",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 26,
								"tag" : "out26",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 27,
								"tag" : "out27",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 28,
								"tag" : "out28",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 29,
								"tag" : "out29",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 30,
								"tag" : "out30",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 31,
								"tag" : "out31",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 32,
								"tag" : "out32",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 33,
								"tag" : "out33",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 34,
								"tag" : "out34",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 35,
								"tag" : "out35",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 36,
								"tag" : "out36",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 37,
								"tag" : "out37",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 38,
								"tag" : "out38",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 39,
								"tag" : "out39",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 40,
								"tag" : "out40",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 41,
								"tag" : "out41",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 42,
								"tag" : "out42",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 43,
								"tag" : "out43",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 44,
								"tag" : "out44",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 45,
								"tag" : "out45",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 46,
								"tag" : "out46",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 47,
								"tag" : "out47",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 48,
								"tag" : "out48",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 49,
								"tag" : "out49",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 50,
								"tag" : "out50",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 51,
								"tag" : "out51",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 52,
								"tag" : "out52",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 53,
								"tag" : "out53",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 54,
								"tag" : "out54",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 55,
								"tag" : "out55",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 56,
								"tag" : "out56",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 57,
								"tag" : "out57",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 58,
								"tag" : "out58",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 59,
								"tag" : "out59",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 60,
								"tag" : "out60",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 61,
								"tag" : "out61",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 62,
								"tag" : "out62",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 63,
								"tag" : "out63",
								"comment" : ""
							}
, 							{
								"type" : "signal",
								"index" : 64,
								"tag" : "out64",
								"comment" : ""
							}
, 							{
								"type" : "event",
								"index" : 65,
								"tag" : "out65",
								"comment" : ""
							}
, 							{
								"type" : "event",
								"index" : 66,
								"tag" : "out66",
								"comment" : ""
							}
 ]
					}
,
					"outlettype" : [ "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "signal", "", "", "list" ],
					"patching_rect" : [ 282.0, 633.0, 298.0, 22.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 528.0, 72.5, 85.0, 22.0 ],
					"rnboattrcache" : 					{
						"spk_parameters/spk10_az" : 						{
							"label" : "spk10_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/spkAtk" : 						{
							"label" : "renderer/spkAtk",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk16" : 						{
							"label" : "grp_spk16",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk9_d" : 						{
							"label" : "spk9_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk26_el" : 						{
							"label" : "spk26_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk5_az" : 						{
							"label" : "spk5_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk36_az" : 						{
							"label" : "spk36_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk27_d" : 						{
							"label" : "spk27_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk14_el" : 						{
							"label" : "spk14_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk51_el" : 						{
							"label" : "spk51_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk10_d" : 						{
							"label" : "spk10_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk54_d" : 						{
							"label" : "spk54_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk4" : 						{
							"label" : "grp_spk4",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk48" : 						{
							"label" : "grp_spk48",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk60_az" : 						{
							"label" : "spk60_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk29_az" : 						{
							"label" : "spk29_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"perimetro/lfo/lfoFrequency" : 						{
							"label" : "lfoFrequency",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z4max" : 						{
							"label" : "test_zones/z4max",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk33" : 						{
							"label" : "grp_spk33",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"scalespeed" : 						{
							"label" : "scalespeed",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk10" : 						{
							"label" : "grp_spk10",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk63_az" : 						{
							"label" : "spk63_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk60" : 						{
							"label" : "grp_spk60",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z7max" : 						{
							"label" : "test_zones/z7max",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"perimetro/lfo/lfoDepth" : 						{
							"label" : "lfoDepth",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk53_el" : 						{
							"label" : "spk53_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk47" : 						{
							"label" : "grp_spk47",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk50_az" : 						{
							"label" : "spk50_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk17_az" : 						{
							"label" : "spk17_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk25_el" : 						{
							"label" : "spk25_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z6elmin" : 						{
							"label" : "test_zones/z6elmin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk60_d" : 						{
							"label" : "spk60_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk7" : 						{
							"label" : "grp_spk7",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z5elmax" : 						{
							"label" : "test_zones/z5elmax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z4elmax" : 						{
							"label" : "test_zones/z4elmax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/reach" : 						{
							"label" : "renderer/reach",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk62" : 						{
							"label" : "grp_spk62",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk49_d" : 						{
							"label" : "spk49_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk21" : 						{
							"label" : "grp_spk21",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk55" : 						{
							"label" : "grp_spk55",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk19_d" : 						{
							"label" : "spk19_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z6wgt" : 						{
							"label" : "test_zones/z6wgt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"segmento/segMin" : 						{
							"label" : "segMin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"aleatorio/velMin" : 						{
							"label" : "velMin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk54_az" : 						{
							"label" : "spk54_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk11" : 						{
							"label" : "grp_spk11",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag7_on" : 						{
							"label" : "tag7_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk30_az" : 						{
							"label" : "spk30_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk34_d" : 						{
							"label" : "spk34_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk5" : 						{
							"label" : "grp_spk5",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z2elmax" : 						{
							"label" : "test_zones/z2elmax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk10_el" : 						{
							"label" : "spk10_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk4_d" : 						{
							"label" : "spk4_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk24_el" : 						{
							"label" : "spk24_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk9_az" : 						{
							"label" : "spk9_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk45_el" : 						{
							"label" : "spk45_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk50_el" : 						{
							"label" : "spk50_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk47_el" : 						{
							"label" : "spk47_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk13" : 						{
							"label" : "grp_spk13",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag11_on" : 						{
							"label" : "tag11_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk0_el" : 						{
							"label" : "spk0_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk3_az" : 						{
							"label" : "spk3_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk58_az" : 						{
							"label" : "spk58_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk46_el" : 						{
							"label" : "spk46_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk28_az" : 						{
							"label" : "spk28_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk1_az" : 						{
							"label" : "spk1_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk11_az" : 						{
							"label" : "spk11_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk49" : 						{
							"label" : "grp_spk49",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk43_d" : 						{
							"label" : "spk43_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk20" : 						{
							"label" : "grp_spk20",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk59_az" : 						{
							"label" : "spk59_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk34_az" : 						{
							"label" : "spk34_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z6min" : 						{
							"label" : "test_zones/z6min",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk42_d" : 						{
							"label" : "spk42_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk8" : 						{
							"label" : "grp_spk8",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk39_d" : 						{
							"label" : "spk39_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z4elmin" : 						{
							"label" : "test_zones/z4elmin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"perimetro/direction" : 						{
							"label" : "direction",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z3elmin" : 						{
							"label" : "test_zones/z3elmin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/spread" : 						{
							"label" : "renderer/spread",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk1" : 						{
							"label" : "grp_spk1",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk31_az" : 						{
							"label" : "spk31_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk53_d" : 						{
							"label" : "spk53_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk6" : 						{
							"label" : "grp_spk6",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/driftdeg" : 						{
							"label" : "renderer/driftdeg",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk39_az" : 						{
							"label" : "spk39_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk7_d" : 						{
							"label" : "spk7_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk0_az" : 						{
							"label" : "spk0_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"perimetro/heightMod" : 						{
							"label" : "heightMod",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"segmento/segMax" : 						{
							"label" : "segMax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk2_az" : 						{
							"label" : "spk2_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk46" : 						{
							"label" : "grp_spk46",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag4_on" : 						{
							"label" : "tag4_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/rndon" : 						{
							"label" : "test_zones/rndon",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk17" : 						{
							"label" : "grp_spk17",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"perimetro/perimetralElevation" : 						{
							"label" : "perimetralElevation",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk23" : 						{
							"label" : "grp_spk23",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"perimetro/velMax" : 						{
							"label" : "velMax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk32" : 						{
							"label" : "grp_spk32",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk5_el" : 						{
							"label" : "spk5_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z5elmin" : 						{
							"label" : "test_zones/z5elmin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk22_az" : 						{
							"label" : "spk22_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk56_d" : 						{
							"label" : "spk56_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk4_az" : 						{
							"label" : "spk4_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk23_el" : 						{
							"label" : "spk23_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z1min" : 						{
							"label" : "test_zones/z1min",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z8elmin" : 						{
							"label" : "test_zones/z8elmin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag1_on" : 						{
							"label" : "tag1_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk16_d" : 						{
							"label" : "spk16_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk47_d" : 						{
							"label" : "spk47_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk5_d" : 						{
							"label" : "spk5_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk40_el" : 						{
							"label" : "spk40_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk32_el" : 						{
							"label" : "spk32_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z2elmin" : 						{
							"label" : "test_zones/z2elmin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk7_el" : 						{
							"label" : "spk7_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk46_d" : 						{
							"label" : "spk46_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag12_on" : 						{
							"label" : "tag12_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk55_az" : 						{
							"label" : "spk55_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk34" : 						{
							"label" : "grp_spk34",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk18_d" : 						{
							"label" : "spk18_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z3elmax" : 						{
							"label" : "test_zones/z3elmax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk40_az" : 						{
							"label" : "spk40_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk48_el" : 						{
							"label" : "spk48_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk31_d" : 						{
							"label" : "spk31_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk50" : 						{
							"label" : "grp_spk50",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk19_el" : 						{
							"label" : "spk19_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk37" : 						{
							"label" : "grp_spk37",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk43_az" : 						{
							"label" : "spk43_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk49_el" : 						{
							"label" : "spk49_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk18_az" : 						{
							"label" : "spk18_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk25" : 						{
							"label" : "grp_spk25",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z4min" : 						{
							"label" : "test_zones/z4min",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk32_az" : 						{
							"label" : "spk32_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk22" : 						{
							"label" : "grp_spk22",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z6max" : 						{
							"label" : "test_zones/z6max",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"aleatorio/smooth" : 						{
							"label" : "smooth",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk41_d" : 						{
							"label" : "spk41_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z3max" : 						{
							"label" : "test_zones/z3max",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk31" : 						{
							"label" : "grp_spk31",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"setstepdeg" : 						{
							"label" : "setstepdeg",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z7wgt" : 						{
							"label" : "test_zones/z7wgt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk37_d" : 						{
							"label" : "spk37_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"segmento/velMin" : 						{
							"label" : "velMin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z2min" : 						{
							"label" : "test_zones/z2min",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk15_az" : 						{
							"label" : "spk15_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk20_d" : 						{
							"label" : "spk20_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag16_on" : 						{
							"label" : "tag16_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag8_on" : 						{
							"label" : "tag8_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk0" : 						{
							"label" : "grp_spk0",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk20_az" : 						{
							"label" : "spk20_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk36_d" : 						{
							"label" : "spk36_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk28_d" : 						{
							"label" : "spk28_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk37_az" : 						{
							"label" : "spk37_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk61_az" : 						{
							"label" : "spk61_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk52_d" : 						{
							"label" : "spk52_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z1wgt" : 						{
							"label" : "test_zones/z1wgt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z5wgt" : 						{
							"label" : "test_zones/z5wgt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk22_d" : 						{
							"label" : "spk22_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk62_az" : 						{
							"label" : "spk62_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk55_d" : 						{
							"label" : "spk55_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/hoaord" : 						{
							"label" : "renderer/hoaord",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk51_az" : 						{
							"label" : "spk51_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk30_el" : 						{
							"label" : "spk30_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk43" : 						{
							"label" : "grp_spk43",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk57_el" : 						{
							"label" : "spk57_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk26_az" : 						{
							"label" : "spk26_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z1elmax" : 						{
							"label" : "test_zones/z1elmax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"sub/sub_chan" : 						{
							"label" : "sub_chan",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk34_el" : 						{
							"label" : "spk34_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk13_az" : 						{
							"label" : "spk13_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag3_on" : 						{
							"label" : "tag3_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk58_d" : 						{
							"label" : "spk58_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk33_az" : 						{
							"label" : "spk33_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk30_d" : 						{
							"label" : "spk30_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk12_az" : 						{
							"label" : "spk12_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk12_el" : 						{
							"label" : "spk12_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk41" : 						{
							"label" : "grp_spk41",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk1_d" : 						{
							"label" : "spk1_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk43_el" : 						{
							"label" : "spk43_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk23_az" : 						{
							"label" : "spk23_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk29" : 						{
							"label" : "grp_spk29",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk38" : 						{
							"label" : "grp_spk38",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk56_az" : 						{
							"label" : "spk56_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk20_el" : 						{
							"label" : "spk20_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk0_d" : 						{
							"label" : "spk0_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk19" : 						{
							"label" : "grp_spk19",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk21_el" : 						{
							"label" : "spk21_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/rndmode" : 						{
							"label" : "test_zones/rndmode",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk2_el" : 						{
							"label" : "spk2_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk57" : 						{
							"label" : "grp_spk57",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"testine/testinaH" : 						{
							"label" : "testinaH",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk41_az" : 						{
							"label" : "spk41_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/spkDecay" : 						{
							"label" : "renderer/spkDecay",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/algo" : 						{
							"label" : "renderer/algo",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk11_d" : 						{
							"label" : "spk11_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk44_az" : 						{
							"label" : "spk44_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk19_az" : 						{
							"label" : "spk19_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z5max" : 						{
							"label" : "test_zones/z5max",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk25_az" : 						{
							"label" : "spk25_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk11_el" : 						{
							"label" : "spk11_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk17_d" : 						{
							"label" : "spk17_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk3_el" : 						{
							"label" : "spk3_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z2wgt" : 						{
							"label" : "test_zones/z2wgt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk48_d" : 						{
							"label" : "spk48_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk61_el" : 						{
							"label" : "spk61_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk12_d" : 						{
							"label" : "spk12_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk36" : 						{
							"label" : "grp_spk36",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk52" : 						{
							"label" : "grp_spk52",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk35" : 						{
							"label" : "grp_spk35",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/sweepmode" : 						{
							"label" : "test_zones/sweepmode",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk60_el" : 						{
							"label" : "spk60_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk18" : 						{
							"label" : "grp_spk18",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk38_d" : 						{
							"label" : "spk38_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk62_el" : 						{
							"label" : "spk62_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk48_az" : 						{
							"label" : "spk48_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk45_az" : 						{
							"label" : "spk45_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk44" : 						{
							"label" : "grp_spk44",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/stmode" : 						{
							"label" : "renderer/stmode",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk29_d" : 						{
							"label" : "spk29_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk17_el" : 						{
							"label" : "spk17_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk61" : 						{
							"label" : "grp_spk61",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk6_d" : 						{
							"label" : "spk6_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk38_el" : 						{
							"label" : "spk38_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk14" : 						{
							"label" : "grp_spk14",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag9_on" : 						{
							"label" : "tag9_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/swapon" : 						{
							"label" : "test_zones/swapon",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z1max" : 						{
							"label" : "test_zones/z1max",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk41_el" : 						{
							"label" : "spk41_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk37_el" : 						{
							"label" : "spk37_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"perimetro/lfo/lfoWave" : 						{
							"label" : "lfoWave",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag5_on" : 						{
							"label" : "tag5_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"traversa/durMax" : 						{
							"label" : "durMax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk6_el" : 						{
							"label" : "spk6_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk15" : 						{
							"label" : "grp_spk15",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk8_az" : 						{
							"label" : "spk8_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk39" : 						{
							"label" : "grp_spk39",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk24_az" : 						{
							"label" : "spk24_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/lockspk" : 						{
							"label" : "test_zones/lockspk",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk58_el" : 						{
							"label" : "spk58_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk57_d" : 						{
							"label" : "spk57_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk3_d" : 						{
							"label" : "spk3_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk15_el" : 						{
							"label" : "spk15_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk23_d" : 						{
							"label" : "spk23_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z7min" : 						{
							"label" : "test_zones/z7min",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk59_el" : 						{
							"label" : "spk59_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk21_az" : 						{
							"label" : "spk21_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk21_d" : 						{
							"label" : "spk21_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z8max" : 						{
							"label" : "test_zones/z8max",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk36_el" : 						{
							"label" : "spk36_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk26_d" : 						{
							"label" : "spk26_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk12" : 						{
							"label" : "grp_spk12",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk42" : 						{
							"label" : "grp_spk42",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk42_el" : 						{
							"label" : "spk42_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z8min" : 						{
							"label" : "test_zones/z8min",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z3wgt" : 						{
							"label" : "test_zones/z3wgt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk52_az" : 						{
							"label" : "spk52_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk57_az" : 						{
							"label" : "spk57_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk56_el" : 						{
							"label" : "spk56_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk18_el" : 						{
							"label" : "spk18_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk3" : 						{
							"label" : "grp_spk3",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/sphmode" : 						{
							"label" : "renderer/sphmode",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk27_az" : 						{
							"label" : "spk27_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"interp/factorTrasferimento" : 						{
							"label" : "factorTrasferimento",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk61_d" : 						{
							"label" : "spk61_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk58" : 						{
							"label" : "grp_spk58",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk62_d" : 						{
							"label" : "spk62_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk24" : 						{
							"label" : "grp_spk24",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/tilt" : 						{
							"label" : "test_zones/tilt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk40" : 						{
							"label" : "grp_spk40",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk42_az" : 						{
							"label" : "spk42_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk44_el" : 						{
							"label" : "spk44_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z8wgt" : 						{
							"label" : "test_zones/z8wgt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk2_d" : 						{
							"label" : "spk2_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk9_el" : 						{
							"label" : "spk9_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z7elmax" : 						{
							"label" : "test_zones/z7elmax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk45" : 						{
							"label" : "grp_spk45",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk30" : 						{
							"label" : "grp_spk30",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk35_az" : 						{
							"label" : "spk35_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/inphase" : 						{
							"label" : "renderer/inphase",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk8_el" : 						{
							"label" : "spk8_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk26" : 						{
							"label" : "grp_spk26",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk56" : 						{
							"label" : "grp_spk56",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk53" : 						{
							"label" : "grp_spk53",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk33_el" : 						{
							"label" : "spk33_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"interp/msTrasferimento" : 						{
							"label" : "msTrasferimento",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk40_d" : 						{
							"label" : "spk40_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk63_el" : 						{
							"label" : "spk63_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk28" : 						{
							"label" : "grp_spk28",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk27_el" : 						{
							"label" : "spk27_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk4_el" : 						{
							"label" : "spk4_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk33_d" : 						{
							"label" : "spk33_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk22_el" : 						{
							"label" : "spk22_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk24_d" : 						{
							"label" : "spk24_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk38_az" : 						{
							"label" : "spk38_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk8_d" : 						{
							"label" : "spk8_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk31_el" : 						{
							"label" : "spk31_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag14_on" : 						{
							"label" : "tag14_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z1elmin" : 						{
							"label" : "test_zones/z1elmin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk51" : 						{
							"label" : "grp_spk51",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk59_d" : 						{
							"label" : "spk59_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag13_on" : 						{
							"label" : "tag13_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk13_el" : 						{
							"label" : "spk13_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk35_d" : 						{
							"label" : "spk35_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"renderer/shape" : 						{
							"label" : "renderer/shape",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk6_az" : 						{
							"label" : "spk6_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk49_az" : 						{
							"label" : "spk49_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk27" : 						{
							"label" : "grp_spk27",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk52_el" : 						{
							"label" : "spk52_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag10_on" : 						{
							"label" : "tag10_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z3min" : 						{
							"label" : "test_zones/z3min",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk54_el" : 						{
							"label" : "spk54_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk28_el" : 						{
							"label" : "spk28_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk32_d" : 						{
							"label" : "spk32_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk15_d" : 						{
							"label" : "spk15_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z2max" : 						{
							"label" : "test_zones/z2max",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk55_el" : 						{
							"label" : "spk55_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag6_on" : 						{
							"label" : "tag6_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z8elmax" : 						{
							"label" : "test_zones/z8elmax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk9" : 						{
							"label" : "grp_spk9",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk59" : 						{
							"label" : "grp_spk59",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk45_d" : 						{
							"label" : "spk45_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk50_d" : 						{
							"label" : "spk50_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk16_az" : 						{
							"label" : "spk16_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk63" : 						{
							"label" : "grp_spk63",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z6elmax" : 						{
							"label" : "test_zones/z6elmax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk2" : 						{
							"label" : "grp_spk2",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk44_d" : 						{
							"label" : "spk44_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk53_az" : 						{
							"label" : "spk53_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk51_d" : 						{
							"label" : "spk51_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z4wgt" : 						{
							"label" : "test_zones/z4wgt",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/thrdeg" : 						{
							"label" : "test_zones/thrdeg",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"segmento/heightDeviation" : 						{
							"label" : "heightDeviation",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"segmento/velMax" : 						{
							"label" : "velMax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"aleatorio/velMax" : 						{
							"label" : "velMax",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk47_az" : 						{
							"label" : "spk47_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk13_d" : 						{
							"label" : "spk13_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk35_el" : 						{
							"label" : "spk35_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk63_d" : 						{
							"label" : "spk63_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk14_d" : 						{
							"label" : "spk14_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk29_el" : 						{
							"label" : "spk29_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/grp_spk54" : 						{
							"label" : "grp_spk54",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk46_az" : 						{
							"label" : "spk46_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z7elmin" : 						{
							"label" : "test_zones/z7elmin",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag2_on" : 						{
							"label" : "tag2_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk1_el" : 						{
							"label" : "spk1_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"testine/testinaA" : 						{
							"label" : "testinaA",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"sub/sub_send" : 						{
							"label" : "sub_send",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk25_d" : 						{
							"label" : "spk25_d",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk7_az" : 						{
							"label" : "spk7_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk16_el" : 						{
							"label" : "spk16_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk39_el" : 						{
							"label" : "spk39_el",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"test_zones/z5min" : 						{
							"label" : "test_zones/z5min",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"subset_params/tag15_on" : 						{
							"label" : "tag15_on",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"spk_parameters/spk14_az" : 						{
							"label" : "spk14_az",
							"isEnum" : 0,
							"parsestring" : ""
						}
,
						"perimetro/active" : 						{
							"label" : "active",
							"isEnum" : 1,
							"parsestring" : "\"off\" \"on\""
						}
,
						"aleatorio/active" : 						{
							"label" : "active",
							"isEnum" : 1,
							"parsestring" : "\"off\" \"on\""
						}
,
						"segmento/active" : 						{
							"label" : "active",
							"isEnum" : 1,
							"parsestring" : "\"off\" \"on\""
						}
,
						"traversa/active" : 						{
							"label" : "active",
							"isEnum" : 1,
							"parsestring" : "\"off\" \"on\""
						}

					}
,
					"rnboversion" : "1.3.5",
					"saved_attribute_attributes" : 					{
						"valueof" : 						{
							"parameter_invisible" : 1,
							"parameter_longname" : "rnbo~",
							"parameter_modmode" : 0,
							"parameter_shortname" : "rnbo~",
							"parameter_type" : 3
						}

					}
,
					"saved_object_attributes" : 					{
						"optimization" : "O1",
						"parameter_enable" : 1,
						"uuid" : "3473935d-7947-11f1-935d-c2203eef32b6"
					}
,
					"snapshot" : 					{
						"filetype" : "C74Snapshot",
						"version" : 2,
						"minorversion" : 0,
						"name" : "snapshotlist",
						"origin" : "rnbo~",
						"type" : "list",
						"subtype" : "Undefined",
						"embed" : 1,
						"snapshot" : 						{
							"test_zones/tilt" : 							{
								"value" : 0.0
							}
,
							"test_zones/sweepmode" : 							{
								"value" : 0.0
							}
,
							"test_zones/rndon" : 							{
								"value" : 0.0
							}
,
							"test_zones/z8wgt" : 							{
								"value" : 1.0
							}
,
							"test_zones/z6wgt" : 							{
								"value" : 1.0
							}
,
							"test_zones/z3wgt" : 							{
								"value" : 1.0
							}
,
							"test_zones/z2wgt" : 							{
								"value" : 1.0
							}
,
							"test_zones/z1wgt" : 							{
								"value" : 1.0
							}
,
							"test_zones/swapon" : 							{
								"value" : 1.0
							}
,
							"test_zones/z4wgt" : 							{
								"value" : 1.0
							}
,
							"test_zones/z8elmin" : 							{
								"value" : 0.0
							}
,
							"test_zones/z1max" : 							{
								"value" : 360.0
							}
,
							"test_zones/z6elmax" : 							{
								"value" : 0.0
							}
,
							"test_zones/z7min" : 							{
								"value" : 0.0
							}
,
							"test_zones/z5elmin" : 							{
								"value" : 0.0
							}
,
							"test_zones/lockspk" : 							{
								"value" : 0.0
							}
,
							"test_zones/rndmode" : 							{
								"value" : 1.0
							}
,
							"test_zones/z3elmin" : 							{
								"value" : 0.0
							}
,
							"test_zones/z2elmax" : 							{
								"value" : 0.0
							}
,
							"test_zones/z2elmin" : 							{
								"value" : 0.0
							}
,
							"setstepdeg" : 							{
								"value" : 5.0
							}
,
							"test_zones/z1elmax" : 							{
								"value" : 90.0
							}
,
							"test_zones/z8max" : 							{
								"value" : 0.0
							}
,
							"test_zones/z8min" : 							{
								"value" : 0.0
							}
,
							"test_zones/z5wgt" : 							{
								"value" : 1.0
							}
,
							"test_zones/z1elmin" : 							{
								"value" : 0.0
							}
,
							"__presetid" : "main",
							"test_zones/z5elmax" : 							{
								"value" : 0.0
							}
,
							"test_zones/z7max" : 							{
								"value" : 0.0
							}
,
							"renderer/driftdeg" : 							{
								"value" : 0.0
							}
,
							"test_zones/z6max" : 							{
								"value" : 0.0
							}
,
							"test_zones/z5max" : 							{
								"value" : 0.0
							}
,
							"renderer/spkAtk" : 							{
								"value" : 5.0
							}
,
							"test_zones/z5min" : 							{
								"value" : 0.0
							}
,
							"__sps" : 							{
								"segmento" : [ 									{
										"__sps" : 										{
											"scalespeed" : 											{

											}
,
											"scalespeed[1]" : 											{

											}
,
											"flip" : 											{

											}

										}
,
										"velMin" : 										{
											"value" : 1076.86850000000004
										}
,
										"velMax" : 										{
											"value" : 4431.876900000000205
										}
,
										"heightDeviation" : 										{
											"value" : 1.0
										}
,
										"segMax" : 										{
											"value" : 1.0
										}
,
										"segMin" : 										{
											"value" : 1.0
										}
,
										"active" : 										{
											"value" : 0.0
										}

									}
 ],
								"traversa" : [ 									{
										"durMax" : 										{
											"value" : 200.0
										}
,
										"active" : 										{
											"value" : 0.0
										}

									}
 ],
								"spk_parameters" : 								{
									"spk58_d" : 									{
										"value" : 0.0
									}
,
									"spk54_d" : 									{
										"value" : 0.0
									}
,
									"spk62_el" : 									{
										"value" : 0.0
									}
,
									"spk61_el" : 									{
										"value" : 0.0
									}
,
									"spk60_el" : 									{
										"value" : 0.0
									}
,
									"spk61_az" : 									{
										"value" : 0.0
									}
,
									"spk60_az" : 									{
										"value" : 0.0
									}
,
									"spk59_d" : 									{
										"value" : 0.0
									}
,
									"spk55_az" : 									{
										"value" : 0.0
									}
,
									"spk50_az" : 									{
										"value" : 0.0
									}
,
									"spk49_az" : 									{
										"value" : 0.0
									}
,
									"spk60_d" : 									{
										"value" : 0.0
									}
,
									"spk48_az" : 									{
										"value" : 0.0
									}
,
									"spk49_el" : 									{
										"value" : 0.0
									}
,
									"spk42_d" : 									{
										"value" : 0.0
									}
,
									"spk40_d" : 									{
										"value" : 0.0
									}
,
									"spk48_el" : 									{
										"value" : 0.0
									}
,
									"spk32_d" : 									{
										"value" : 1.0
									}
,
									"spk36_d" : 									{
										"value" : 1.0
									}
,
									"spk45_el" : 									{
										"value" : 0.0
									}
,
									"spk44_el" : 									{
										"value" : 0.0
									}
,
									"spk43_el" : 									{
										"value" : 0.0
									}
,
									"spk42_el" : 									{
										"value" : 0.0
									}
,
									"spk41_el" : 									{
										"value" : 0.0
									}
,
									"spk40_el" : 									{
										"value" : 0.0
									}
,
									"spk39_el" : 									{
										"value" : 0.0
									}
,
									"spk32_el" : 									{
										"value" : 43.0
									}
,
									"spk38_d" : 									{
										"value" : 0.0
									}
,
									"spk35_el" : 									{
										"value" : 43.0
									}
,
									"spk50_d" : 									{
										"value" : 0.0
									}
,
									"spk47_az" : 									{
										"value" : 0.0
									}
,
									"spk46_az" : 									{
										"value" : 0.0
									}
,
									"spk34_d" : 									{
										"value" : 1.0
									}
,
									"spk42_az" : 									{
										"value" : 0.0
									}
,
									"spk40_az" : 									{
										"value" : 0.0
									}
,
									"spk39_az" : 									{
										"value" : 0.0
									}
,
									"spk38_az" : 									{
										"value" : 0.0
									}
,
									"spk52_d" : 									{
										"value" : 0.0
									}
,
									"spk37_az" : 									{
										"value" : 0.0
									}
,
									"spk33_az" : 									{
										"value" : 45.0
									}
,
									"spk56_d" : 									{
										"value" : 0.0
									}
,
									"spk34_az" : 									{
										"value" : 135.0
									}
,
									"spk44_az" : 									{
										"value" : 0.0
									}
,
									"spk20_d" : 									{
										"value" : 0.0
									}
,
									"spk20_az" : 									{
										"value" : 0.0
									}
,
									"spk21_d" : 									{
										"value" : 0.0
									}
,
									"spk37_el" : 									{
										"value" : 0.0
									}
,
									"spk41_az" : 									{
										"value" : 0.0
									}
,
									"spk24_d" : 									{
										"value" : 0.0
									}
,
									"spk13_el" : 									{
										"value" : 0.0
									}
,
									"spk25_d" : 									{
										"value" : 0.0
									}
,
									"spk52_az" : 									{
										"value" : 0.0
									}
,
									"spk10_el" : 									{
										"value" : 45.0
									}
,
									"spk29_d" : 									{
										"value" : 0.0
									}
,
									"spk45_az" : 									{
										"value" : 0.0
									}
,
									"spk30_d" : 									{
										"value" : 0.0
									}
,
									"spk21_az" : 									{
										"value" : 0.0
									}
,
									"spk31_d" : 									{
										"value" : 0.0
									}
,
									"spk57_el" : 									{
										"value" : 0.0
									}
,
									"spk7_az" : 									{
										"value" : -45.0
									}
,
									"spk17_d" : 									{
										"value" : 0.0
									}
,
									"spk18_el" : 									{
										"value" : 0.0
									}
,
									"spk58_el" : 									{
										"value" : 0.0
									}
,
									"spk8_az" : 									{
										"value" : 0.0
									}
,
									"spk27_d" : 									{
										"value" : 0.0
									}
,
									"spk51_d" : 									{
										"value" : 0.0
									}
,
									"spk19_el" : 									{
										"value" : 0.0
									}
,
									"spk26_el" : 									{
										"value" : 0.0
									}
,
									"spk18_az" : 									{
										"value" : 0.0
									}
,
									"spk27_el" : 									{
										"value" : 0.0
									}
,
									"spk19_az" : 									{
										"value" : 0.0
									}
,
									"spk55_d" : 									{
										"value" : 0.0
									}
,
									"spk58_az" : 									{
										"value" : 0.0
									}
,
									"spk16_el" : 									{
										"value" : 0.0
									}
,
									"spk30_el" : 									{
										"value" : 0.0
									}
,
									"spk41_d" : 									{
										"value" : 0.0
									}
,
									"spk22_az" : 									{
										"value" : 0.0
									}
,
									"spk59_az" : 									{
										"value" : 0.0
									}
,
									"spk4_d" : 									{
										"value" : 1.0
									}
,
									"spk17_el" : 									{
										"value" : 0.0
									}
,
									"spk31_el" : 									{
										"value" : 0.0
									}
,
									"spk23_az" : 									{
										"value" : 0.0
									}
,
									"spk61_d" : 									{
										"value" : 0.0
									}
,
									"spk0_d" : 									{
										"value" : 1.0
									}
,
									"spk24_az" : 									{
										"value" : 0.0
									}
,
									"spk25_az" : 									{
										"value" : 0.0
									}
,
									"spk26_az" : 									{
										"value" : 0.0
									}
,
									"spk28_az" : 									{
										"value" : 0.0
									}
,
									"spk33_d" : 									{
										"value" : 1.0
									}
,
									"spk24_el" : 									{
										"value" : 0.0
									}
,
									"spk16_az" : 									{
										"value" : 0.0
									}
,
									"spk16_d" : 									{
										"value" : 0.0
									}
,
									"spk30_az" : 									{
										"value" : 0.0
									}
,
									"spk43_d" : 									{
										"value" : 0.0
									}
,
									"spk25_el" : 									{
										"value" : 0.0
									}
,
									"spk17_az" : 									{
										"value" : 0.0
									}
,
									"spk26_d" : 									{
										"value" : 0.0
									}
,
									"spk31_az" : 									{
										"value" : 0.0
									}
,
									"spk33_el" : 									{
										"value" : 43.0
									}
,
									"spk18_d" : 									{
										"value" : 0.0
									}
,
									"spk63_d" : 									{
										"value" : 0.0
									}
,
									"spk14_az" : 									{
										"value" : 0.0
									}
,
									"spk2_d" : 									{
										"value" : 1.0
									}
,
									"spk3_d" : 									{
										"value" : 1.0
									}
,
									"spk27_az" : 									{
										"value" : 0.0
									}
,
									"spk11_az" : 									{
										"value" : 0.0
									}
,
									"spk6_d" : 									{
										"value" : 1.0
									}
,
									"spk49_d" : 									{
										"value" : 0.0
									}
,
									"spk54_az" : 									{
										"value" : 0.0
									}
,
									"spk12_el" : 									{
										"value" : 90.0
									}
,
									"spk15_d" : 									{
										"value" : 0.0
									}
,
									"spk47_el" : 									{
										"value" : 0.0
									}
,
									"spk22_d" : 									{
										"value" : 0.0
									}
,
									"spk1_el" : 									{
										"value" : 0.0
									}
,
									"spk2_el" : 									{
										"value" : 0.0
									}
,
									"spk3_el" : 									{
										"value" : 0.0
									}
,
									"spk45_d" : 									{
										"value" : 0.0
									}
,
									"spk11_d" : 									{
										"value" : 1.0
									}
,
									"spk4_el" : 									{
										"value" : 0.0
									}
,
									"spk35_az" : 									{
										"value" : -135.0
									}
,
									"spk5_d" : 									{
										"value" : 1.0
									}
,
									"spk5_el" : 									{
										"value" : 0.0
									}
,
									"spk44_d" : 									{
										"value" : 0.0
									}
,
									"spk43_az" : 									{
										"value" : 0.0
									}
,
									"spk10_d" : 									{
										"value" : 1.0
									}
,
									"spk6_el" : 									{
										"value" : 0.0
									}
,
									"spk7_el" : 									{
										"value" : 0.0
									}
,
									"spk8_el" : 									{
										"value" : 45.0
									}
,
									"spk53_el" : 									{
										"value" : 0.0
									}
,
									"spk3_az" : 									{
										"value" : 135.0
									}
,
									"spk56_az" : 									{
										"value" : 0.0
									}
,
									"spk8_d" : 									{
										"value" : 1.0
									}
,
									"spk63_el" : 									{
										"value" : 0.0
									}
,
									"spk9_el" : 									{
										"value" : 45.0
									}
,
									"spk47_d" : 									{
										"value" : 0.0
									}
,
									"spk13_d" : 									{
										"value" : 0.0
									}
,
									"spk53_az" : 									{
										"value" : 0.0
									}
,
									"spk39_d" : 									{
										"value" : 0.0
									}
,
									"spk11_el" : 									{
										"value" : 90.0
									}
,
									"spk23_d" : 									{
										"value" : 0.0
									}
,
									"spk22_el" : 									{
										"value" : 0.0
									}
,
									"spk32_az" : 									{
										"value" : -45.0
									}
,
									"spk28_el" : 									{
										"value" : 0.0
									}
,
									"spk9_d" : 									{
										"value" : 1.0
									}
,
									"spk29_el" : 									{
										"value" : 0.0
									}
,
									"spk48_d" : 									{
										"value" : 0.0
									}
,
									"spk36_el" : 									{
										"value" : 90.0
									}
,
									"spk14_d" : 									{
										"value" : 0.0
									}
,
									"spk36_az" : 									{
										"value" : 0.0
									}
,
									"spk35_d" : 									{
										"value" : 1.0
									}
,
									"spk14_el" : 									{
										"value" : 0.0
									}
,
									"spk15_az" : 									{
										"value" : 0.0
									}
,
									"spk38_el" : 									{
										"value" : 0.0
									}
,
									"spk7_d" : 									{
										"value" : 1.0
									}
,
									"spk55_el" : 									{
										"value" : 0.0
									}
,
									"spk5_az" : 									{
										"value" : -135.0
									}
,
									"spk23_el" : 									{
										"value" : 0.0
									}
,
									"spk50_el" : 									{
										"value" : 0.0
									}
,
									"spk0_az" : 									{
										"value" : 0.0
									}
,
									"spk57_d" : 									{
										"value" : 0.0
									}
,
									"spk10_az" : 									{
										"value" : 180.0
									}
,
									"spk34_el" : 									{
										"value" : 43.0
									}
,
									"spk28_d" : 									{
										"value" : 0.0
									}
,
									"spk57_az" : 									{
										"value" : 0.0
									}
,
									"spk15_el" : 									{
										"value" : 0.0
									}
,
									"spk52_el" : 									{
										"value" : 0.0
									}
,
									"spk2_az" : 									{
										"value" : 90.0
									}
,
									"spk62_az" : 									{
										"value" : 0.0
									}
,
									"spk20_el" : 									{
										"value" : 0.0
									}
,
									"spk12_az" : 									{
										"value" : 0.0
									}
,
									"spk21_el" : 									{
										"value" : 0.0
									}
,
									"spk29_az" : 									{
										"value" : 0.0
									}
,
									"spk53_d" : 									{
										"value" : 0.0
									}
,
									"spk13_az" : 									{
										"value" : 0.0
									}
,
									"spk46_d" : 									{
										"value" : 0.0
									}
,
									"spk46_el" : 									{
										"value" : 0.0
									}
,
									"spk12_d" : 									{
										"value" : 1.0
									}
,
									"spk0_el" : 									{
										"value" : 0.0
									}
,
									"spk59_el" : 									{
										"value" : 0.0
									}
,
									"spk63_az" : 									{
										"value" : 0.0
									}
,
									"spk37_d" : 									{
										"value" : 0.0
									}
,
									"spk9_az" : 									{
										"value" : 90.0
									}
,
									"spk54_el" : 									{
										"value" : 0.0
									}
,
									"spk4_az" : 									{
										"value" : 180.0
									}
,
									"spk56_el" : 									{
										"value" : 0.0
									}
,
									"spk6_az" : 									{
										"value" : -90.0
									}
,
									"spk51_az" : 									{
										"value" : 0.0
									}
,
									"spk19_d" : 									{
										"value" : 0.0
									}
,
									"spk62_d" : 									{
										"value" : 0.0
									}
,
									"spk1_d" : 									{
										"value" : 1.0
									}
,
									"spk51_el" : 									{
										"value" : 0.0
									}
,
									"spk1_az" : 									{
										"value" : 45.0
									}

								}
,
								"scrivi_diffusori" : 								{

								}
,
								"aleatorio" : [ 									{
										"smooth" : 										{
											"value" : 0.5
										}
,
										"__sps" : 										{
											"scalespeed" : 											{

											}
,
											"scalespeed[1]" : 											{

											}
,
											"inc" : 											{

											}

										}
,
										"velMax" : 										{
											"value" : 4431.876900000000205
										}
,
										"velMin" : 										{
											"value" : 200.0
										}
,
										"active" : 										{
											"value" : 0.0
										}

									}
 ],
								"subset_manager" : 								{

								}
,
								"memoria_spk" : 								{

								}
,
								"subset_params" : 								{
									"grp_spk49" : 									{
										"value" : 0.0
									}
,
									"grp_spk39" : 									{
										"value" : 0.0
									}
,
									"grp_spk38" : 									{
										"value" : 0.0
									}
,
									"grp_spk33" : 									{
										"value" : 0.0
									}
,
									"grp_spk34" : 									{
										"value" : 0.0
									}
,
									"grp_spk35" : 									{
										"value" : 0.0
									}
,
									"grp_spk36" : 									{
										"value" : 0.0
									}
,
									"grp_spk32" : 									{
										"value" : 0.0
									}
,
									"grp_spk47" : 									{
										"value" : 0.0
									}
,
									"grp_spk56" : 									{
										"value" : 0.0
									}
,
									"grp_spk46" : 									{
										"value" : 0.0
									}
,
									"grp_spk37" : 									{
										"value" : 0.0
									}
,
									"tag9_on" : 									{
										"value" : 0.0
									}
,
									"tag10_on" : 									{
										"value" : 0.0
									}
,
									"tag11_on" : 									{
										"value" : 0.0
									}
,
									"tag12_on" : 									{
										"value" : 0.0
									}
,
									"tag13_on" : 									{
										"value" : 0.0
									}
,
									"tag15_on" : 									{
										"value" : 0.0
									}
,
									"grp_spk24" : 									{
										"value" : 0.0
									}
,
									"grp_spk25" : 									{
										"value" : 0.0
									}
,
									"grp_spk26" : 									{
										"value" : 0.0
									}
,
									"grp_spk27" : 									{
										"value" : 0.0
									}
,
									"grp_spk28" : 									{
										"value" : 0.0
									}
,
									"grp_spk29" : 									{
										"value" : 0.0
									}
,
									"grp_spk30" : 									{
										"value" : 0.0
									}
,
									"grp_spk55" : 									{
										"value" : 0.0
									}
,
									"tag16_on" : 									{
										"value" : 0.0
									}
,
									"tag1_on" : 									{
										"value" : 1.0
									}
,
									"tag3_on" : 									{
										"value" : 0.0
									}
,
									"grp_spk42" : 									{
										"value" : 0.0
									}
,
									"tag6_on" : 									{
										"value" : 0.0
									}
,
									"grp_spk31" : 									{
										"value" : 0.0
									}
,
									"tag7_on" : 									{
										"value" : 0.0
									}
,
									"grp_spk48" : 									{
										"value" : 0.0
									}
,
									"tag8_on" : 									{
										"value" : 0.0
									}
,
									"grp_spk54" : 									{
										"value" : 0.0
									}
,
									"grp_spk9" : 									{
										"value" : 1.0
									}
,
									"grp_spk20" : 									{
										"value" : 0.0
									}
,
									"grp_spk21" : 									{
										"value" : 0.0
									}
,
									"tag4_on" : 									{
										"value" : 0.0
									}
,
									"grp_spk22" : 									{
										"value" : 0.0
									}
,
									"grp_spk23" : 									{
										"value" : 0.0
									}
,
									"grp_spk63" : 									{
										"value" : 0.0
									}
,
									"tag5_on" : 									{
										"value" : 0.0
									}
,
									"grp_spk53" : 									{
										"value" : 0.0
									}
,
									"grp_spk62" : 									{
										"value" : 0.0
									}
,
									"grp_spk52" : 									{
										"value" : 0.0
									}
,
									"grp_spk11" : 									{
										"value" : 1.0
									}
,
									"tag2_on" : 									{
										"value" : 0.0
									}
,
									"tag14_on" : 									{
										"value" : 0.0
									}
,
									"grp_spk5" : 									{
										"value" : 1.0
									}
,
									"grp_spk45" : 									{
										"value" : 0.0
									}
,
									"grp_spk8" : 									{
										"value" : 1.0
									}
,
									"grp_spk12" : 									{
										"value" : 0.0
									}
,
									"grp_spk13" : 									{
										"value" : 0.0
									}
,
									"grp_spk14" : 									{
										"value" : 0.0
									}
,
									"grp_spk57" : 									{
										"value" : 0.0
									}
,
									"grp_spk0" : 									{
										"value" : 1.0
									}
,
									"grp_spk15" : 									{
										"value" : 0.0
									}
,
									"grp_spk51" : 									{
										"value" : 0.0
									}
,
									"grp_spk19" : 									{
										"value" : 0.0
									}
,
									"grp_spk4" : 									{
										"value" : 1.0
									}
,
									"grp_spk41" : 									{
										"value" : 0.0
									}
,
									"grp_spk61" : 									{
										"value" : 0.0
									}
,
									"grp_spk18" : 									{
										"value" : 0.0
									}
,
									"grp_spk40" : 									{
										"value" : 0.0
									}
,
									"grp_spk3" : 									{
										"value" : 1.0
									}
,
									"grp_spk50" : 									{
										"value" : 0.0
									}
,
									"grp_spk10" : 									{
										"value" : 1.0
									}
,
									"grp_spk44" : 									{
										"value" : 0.0
									}
,
									"grp_spk7" : 									{
										"value" : 1.0
									}
,
									"grp_spk17" : 									{
										"value" : 0.0
									}
,
									"grp_spk59" : 									{
										"value" : 0.0
									}
,
									"grp_spk2" : 									{
										"value" : 1.0
									}
,
									"grp_spk60" : 									{
										"value" : 0.0
									}
,
									"grp_spk43" : 									{
										"value" : 0.0
									}
,
									"grp_spk6" : 									{
										"value" : 1.0
									}
,
									"grp_spk16" : 									{
										"value" : 0.0
									}
,
									"grp_spk58" : 									{
										"value" : 0.0
									}
,
									"grp_spk1" : 									{
										"value" : 1.0
									}

								}
,
								"memoria_allra" : 								{

								}
,
								"dummy" : 								{

								}
,
								"testine" : 								{
									"testinaH" : 									{
										"value" : 0.0
									}
,
									"testinaA" : 									{
										"value" : 0.0
									}

								}
,
								"precompute_vbap" : 								{

								}
,
								"perimetro" : [ 									{
										"__sps" : 										{
											"lfo" : [ 												{
													"lfoDepth" : 													{
														"value" : 0.5
													}
,
													"lfoWave" : 													{
														"value" : 0.0
													}
,
													"lfoFrequency" : 													{
														"value" : 1.0
													}

												}
 ],
											"scalespeed" : 											{

											}

										}
,
										"velMax" : 										{
											"value" : 1000.0
										}
,
										"perimetralElevation" : 										{
											"value" : 0.0
										}
,
										"heightMod" : 										{
											"value" : 0.0
										}
,
										"direction" : 										{
											"value" : 1.0
										}
,
										"active" : 										{
											"value" : 0.0
										}

									}
 ],
								"setTestine" : 								{

								}
,
								"memoria_vbap" : 								{

								}
,
								"interp" : 								{
									"factorTrasferimento" : 									{
										"value" : 1.0
									}
,
									"msTrasferimento" : 									{
										"value" : 0.0
									}

								}
,
								"sub" : 								{
									"sub_chan" : 									{
										"value" : 0.0
									}
,
									"sub_send" : 									{
										"value" : 1.0
									}

								}
,
								"suboff" : 								{

								}

							}
,
							"renderer/spkDecay" : 							{
								"value" : 5.0
							}
,
							"test_zones/z4max" : 							{
								"value" : 0.0
							}
,
							"test_zones/z4min" : 							{
								"value" : 0.0
							}
,
							"test_zones/z3elmax" : 							{
								"value" : 0.0
							}
,
							"test_zones/z3min" : 							{
								"value" : 0.0
							}
,
							"scalespeed" : 							{
								"value" : 1.0
							}
,
							"test_zones/z2max" : 							{
								"value" : 0.0
							}
,
							"renderer/inphase" : 							{
								"value" : 0.0
							}
,
							"test_zones/z2min" : 							{
								"value" : 0.0
							}
,
							"test_zones/thrdeg" : 							{
								"value" : 30.0
							}
,
							"test_zones/z7elmax" : 							{
								"value" : 0.0
							}
,
							"test_zones/z8elmax" : 							{
								"value" : 0.0
							}
,
							"test_zones/z7elmin" : 							{
								"value" : 0.0
							}
,
							"test_zones/z6elmin" : 							{
								"value" : 0.0
							}
,
							"test_zones/z1min" : 							{
								"value" : 0.0
							}
,
							"renderer/sphmode" : 							{
								"value" : 0.0
							}
,
							"test_zones/z4elmin" : 							{
								"value" : 0.0
							}
,
							"renderer/reach" : 							{
								"value" : 0.0
							}
,
							"test_zones/z4elmax" : 							{
								"value" : 0.0
							}
,
							"renderer/spread" : 							{
								"value" : 0.0
							}
,
							"renderer/hoaord" : 							{
								"value" : 7.0
							}
,
							"test_zones/z7wgt" : 							{
								"value" : 1.0
							}
,
							"renderer/stmode" : 							{
								"value" : 0.0
							}
,
							"test_zones/z6min" : 							{
								"value" : 0.0
							}
,
							"renderer/shape" : 							{
								"value" : 1.0
							}
,
							"test_zones/z3max" : 							{
								"value" : 0.0
							}
,
							"renderer/algo" : 							{
								"value" : 1.0
							}

						}
,
						"snapshotlist" : 						{
							"current_snapshot" : 0,
							"entries" : [ 								{
									"filetype" : "C74Snapshot",
									"version" : 2,
									"minorversion" : 0,
									"name" : "untitled",
									"origin" : "main",
									"type" : "rnbo",
									"subtype" : "",
									"embed" : 1,
									"snapshot" : 									{
										"test_zones/tilt" : 										{
											"value" : 0.0
										}
,
										"test_zones/sweepmode" : 										{
											"value" : 0.0
										}
,
										"test_zones/rndon" : 										{
											"value" : 0.0
										}
,
										"test_zones/z8wgt" : 										{
											"value" : 1.0
										}
,
										"test_zones/z6wgt" : 										{
											"value" : 1.0
										}
,
										"test_zones/z3wgt" : 										{
											"value" : 1.0
										}
,
										"test_zones/z2wgt" : 										{
											"value" : 1.0
										}
,
										"test_zones/z1wgt" : 										{
											"value" : 1.0
										}
,
										"test_zones/swapon" : 										{
											"value" : 1.0
										}
,
										"test_zones/z4wgt" : 										{
											"value" : 1.0
										}
,
										"test_zones/z8elmin" : 										{
											"value" : 0.0
										}
,
										"test_zones/z1max" : 										{
											"value" : 360.0
										}
,
										"test_zones/z6elmax" : 										{
											"value" : 0.0
										}
,
										"test_zones/z7min" : 										{
											"value" : 0.0
										}
,
										"test_zones/z5elmin" : 										{
											"value" : 0.0
										}
,
										"test_zones/lockspk" : 										{
											"value" : 0.0
										}
,
										"test_zones/rndmode" : 										{
											"value" : 1.0
										}
,
										"test_zones/z3elmin" : 										{
											"value" : 0.0
										}
,
										"test_zones/z2elmax" : 										{
											"value" : 0.0
										}
,
										"test_zones/z2elmin" : 										{
											"value" : 0.0
										}
,
										"setstepdeg" : 										{
											"value" : 5.0
										}
,
										"test_zones/z1elmax" : 										{
											"value" : 90.0
										}
,
										"test_zones/z8max" : 										{
											"value" : 0.0
										}
,
										"test_zones/z8min" : 										{
											"value" : 0.0
										}
,
										"test_zones/z5wgt" : 										{
											"value" : 1.0
										}
,
										"test_zones/z1elmin" : 										{
											"value" : 0.0
										}
,
										"__presetid" : "main",
										"test_zones/z5elmax" : 										{
											"value" : 0.0
										}
,
										"test_zones/z7max" : 										{
											"value" : 0.0
										}
,
										"renderer/driftdeg" : 										{
											"value" : 0.0
										}
,
										"test_zones/z6max" : 										{
											"value" : 0.0
										}
,
										"test_zones/z5max" : 										{
											"value" : 0.0
										}
,
										"renderer/spkAtk" : 										{
											"value" : 5.0
										}
,
										"test_zones/z5min" : 										{
											"value" : 0.0
										}
,
										"__sps" : 										{
											"segmento" : [ 												{
													"__sps" : 													{
														"scalespeed" : 														{

														}
,
														"scalespeed[1]" : 														{

														}
,
														"flip" : 														{

														}

													}
,
													"velMin" : 													{
														"value" : 1076.86850000000004
													}
,
													"velMax" : 													{
														"value" : 4431.876900000000205
													}
,
													"heightDeviation" : 													{
														"value" : 1.0
													}
,
													"segMax" : 													{
														"value" : 1.0
													}
,
													"segMin" : 													{
														"value" : 1.0
													}
,
													"active" : 													{
														"value" : 0.0
													}

												}
 ],
											"traversa" : [ 												{
													"durMax" : 													{
														"value" : 200.0
													}
,
													"active" : 													{
														"value" : 0.0
													}

												}
 ],
											"spk_parameters" : 											{
												"spk58_d" : 												{
													"value" : 0.0
												}
,
												"spk54_d" : 												{
													"value" : 0.0
												}
,
												"spk62_el" : 												{
													"value" : 0.0
												}
,
												"spk61_el" : 												{
													"value" : 0.0
												}
,
												"spk60_el" : 												{
													"value" : 0.0
												}
,
												"spk61_az" : 												{
													"value" : 0.0
												}
,
												"spk60_az" : 												{
													"value" : 0.0
												}
,
												"spk59_d" : 												{
													"value" : 0.0
												}
,
												"spk55_az" : 												{
													"value" : 0.0
												}
,
												"spk50_az" : 												{
													"value" : 0.0
												}
,
												"spk49_az" : 												{
													"value" : 0.0
												}
,
												"spk60_d" : 												{
													"value" : 0.0
												}
,
												"spk48_az" : 												{
													"value" : 0.0
												}
,
												"spk49_el" : 												{
													"value" : 0.0
												}
,
												"spk42_d" : 												{
													"value" : 0.0
												}
,
												"spk40_d" : 												{
													"value" : 0.0
												}
,
												"spk48_el" : 												{
													"value" : 0.0
												}
,
												"spk32_d" : 												{
													"value" : 1.0
												}
,
												"spk36_d" : 												{
													"value" : 1.0
												}
,
												"spk45_el" : 												{
													"value" : 0.0
												}
,
												"spk44_el" : 												{
													"value" : 0.0
												}
,
												"spk43_el" : 												{
													"value" : 0.0
												}
,
												"spk42_el" : 												{
													"value" : 0.0
												}
,
												"spk41_el" : 												{
													"value" : 0.0
												}
,
												"spk40_el" : 												{
													"value" : 0.0
												}
,
												"spk39_el" : 												{
													"value" : 0.0
												}
,
												"spk32_el" : 												{
													"value" : 43.0
												}
,
												"spk38_d" : 												{
													"value" : 0.0
												}
,
												"spk35_el" : 												{
													"value" : 43.0
												}
,
												"spk50_d" : 												{
													"value" : 0.0
												}
,
												"spk47_az" : 												{
													"value" : 0.0
												}
,
												"spk46_az" : 												{
													"value" : 0.0
												}
,
												"spk34_d" : 												{
													"value" : 1.0
												}
,
												"spk42_az" : 												{
													"value" : 0.0
												}
,
												"spk40_az" : 												{
													"value" : 0.0
												}
,
												"spk39_az" : 												{
													"value" : 0.0
												}
,
												"spk38_az" : 												{
													"value" : 0.0
												}
,
												"spk52_d" : 												{
													"value" : 0.0
												}
,
												"spk37_az" : 												{
													"value" : 0.0
												}
,
												"spk33_az" : 												{
													"value" : 45.0
												}
,
												"spk56_d" : 												{
													"value" : 0.0
												}
,
												"spk34_az" : 												{
													"value" : 135.0
												}
,
												"spk44_az" : 												{
													"value" : 0.0
												}
,
												"spk20_d" : 												{
													"value" : 0.0
												}
,
												"spk20_az" : 												{
													"value" : 0.0
												}
,
												"spk21_d" : 												{
													"value" : 0.0
												}
,
												"spk37_el" : 												{
													"value" : 0.0
												}
,
												"spk41_az" : 												{
													"value" : 0.0
												}
,
												"spk24_d" : 												{
													"value" : 0.0
												}
,
												"spk13_el" : 												{
													"value" : 0.0
												}
,
												"spk25_d" : 												{
													"value" : 0.0
												}
,
												"spk52_az" : 												{
													"value" : 0.0
												}
,
												"spk10_el" : 												{
													"value" : 45.0
												}
,
												"spk29_d" : 												{
													"value" : 0.0
												}
,
												"spk45_az" : 												{
													"value" : 0.0
												}
,
												"spk30_d" : 												{
													"value" : 0.0
												}
,
												"spk21_az" : 												{
													"value" : 0.0
												}
,
												"spk31_d" : 												{
													"value" : 0.0
												}
,
												"spk57_el" : 												{
													"value" : 0.0
												}
,
												"spk7_az" : 												{
													"value" : -45.0
												}
,
												"spk17_d" : 												{
													"value" : 0.0
												}
,
												"spk18_el" : 												{
													"value" : 0.0
												}
,
												"spk58_el" : 												{
													"value" : 0.0
												}
,
												"spk8_az" : 												{
													"value" : 0.0
												}
,
												"spk27_d" : 												{
													"value" : 0.0
												}
,
												"spk51_d" : 												{
													"value" : 0.0
												}
,
												"spk19_el" : 												{
													"value" : 0.0
												}
,
												"spk26_el" : 												{
													"value" : 0.0
												}
,
												"spk18_az" : 												{
													"value" : 0.0
												}
,
												"spk27_el" : 												{
													"value" : 0.0
												}
,
												"spk19_az" : 												{
													"value" : 0.0
												}
,
												"spk55_d" : 												{
													"value" : 0.0
												}
,
												"spk58_az" : 												{
													"value" : 0.0
												}
,
												"spk16_el" : 												{
													"value" : 0.0
												}
,
												"spk30_el" : 												{
													"value" : 0.0
												}
,
												"spk41_d" : 												{
													"value" : 0.0
												}
,
												"spk22_az" : 												{
													"value" : 0.0
												}
,
												"spk59_az" : 												{
													"value" : 0.0
												}
,
												"spk4_d" : 												{
													"value" : 1.0
												}
,
												"spk17_el" : 												{
													"value" : 0.0
												}
,
												"spk31_el" : 												{
													"value" : 0.0
												}
,
												"spk23_az" : 												{
													"value" : 0.0
												}
,
												"spk61_d" : 												{
													"value" : 0.0
												}
,
												"spk0_d" : 												{
													"value" : 1.0
												}
,
												"spk24_az" : 												{
													"value" : 0.0
												}
,
												"spk25_az" : 												{
													"value" : 0.0
												}
,
												"spk26_az" : 												{
													"value" : 0.0
												}
,
												"spk28_az" : 												{
													"value" : 0.0
												}
,
												"spk33_d" : 												{
													"value" : 1.0
												}
,
												"spk24_el" : 												{
													"value" : 0.0
												}
,
												"spk16_az" : 												{
													"value" : 0.0
												}
,
												"spk16_d" : 												{
													"value" : 0.0
												}
,
												"spk30_az" : 												{
													"value" : 0.0
												}
,
												"spk43_d" : 												{
													"value" : 0.0
												}
,
												"spk25_el" : 												{
													"value" : 0.0
												}
,
												"spk17_az" : 												{
													"value" : 0.0
												}
,
												"spk26_d" : 												{
													"value" : 0.0
												}
,
												"spk31_az" : 												{
													"value" : 0.0
												}
,
												"spk33_el" : 												{
													"value" : 43.0
												}
,
												"spk18_d" : 												{
													"value" : 0.0
												}
,
												"spk63_d" : 												{
													"value" : 0.0
												}
,
												"spk14_az" : 												{
													"value" : 0.0
												}
,
												"spk2_d" : 												{
													"value" : 1.0
												}
,
												"spk3_d" : 												{
													"value" : 1.0
												}
,
												"spk27_az" : 												{
													"value" : 0.0
												}
,
												"spk11_az" : 												{
													"value" : 0.0
												}
,
												"spk6_d" : 												{
													"value" : 1.0
												}
,
												"spk49_d" : 												{
													"value" : 0.0
												}
,
												"spk54_az" : 												{
													"value" : 0.0
												}
,
												"spk12_el" : 												{
													"value" : 90.0
												}
,
												"spk15_d" : 												{
													"value" : 0.0
												}
,
												"spk47_el" : 												{
													"value" : 0.0
												}
,
												"spk22_d" : 												{
													"value" : 0.0
												}
,
												"spk1_el" : 												{
													"value" : 0.0
												}
,
												"spk2_el" : 												{
													"value" : 0.0
												}
,
												"spk3_el" : 												{
													"value" : 0.0
												}
,
												"spk45_d" : 												{
													"value" : 0.0
												}
,
												"spk11_d" : 												{
													"value" : 1.0
												}
,
												"spk4_el" : 												{
													"value" : 0.0
												}
,
												"spk35_az" : 												{
													"value" : -135.0
												}
,
												"spk5_d" : 												{
													"value" : 1.0
												}
,
												"spk5_el" : 												{
													"value" : 0.0
												}
,
												"spk44_d" : 												{
													"value" : 0.0
												}
,
												"spk43_az" : 												{
													"value" : 0.0
												}
,
												"spk10_d" : 												{
													"value" : 1.0
												}
,
												"spk6_el" : 												{
													"value" : 0.0
												}
,
												"spk7_el" : 												{
													"value" : 0.0
												}
,
												"spk8_el" : 												{
													"value" : 45.0
												}
,
												"spk53_el" : 												{
													"value" : 0.0
												}
,
												"spk3_az" : 												{
													"value" : 135.0
												}
,
												"spk56_az" : 												{
													"value" : 0.0
												}
,
												"spk8_d" : 												{
													"value" : 1.0
												}
,
												"spk63_el" : 												{
													"value" : 0.0
												}
,
												"spk9_el" : 												{
													"value" : 45.0
												}
,
												"spk47_d" : 												{
													"value" : 0.0
												}
,
												"spk13_d" : 												{
													"value" : 0.0
												}
,
												"spk53_az" : 												{
													"value" : 0.0
												}
,
												"spk39_d" : 												{
													"value" : 0.0
												}
,
												"spk11_el" : 												{
													"value" : 90.0
												}
,
												"spk23_d" : 												{
													"value" : 0.0
												}
,
												"spk22_el" : 												{
													"value" : 0.0
												}
,
												"spk32_az" : 												{
													"value" : -45.0
												}
,
												"spk28_el" : 												{
													"value" : 0.0
												}
,
												"spk9_d" : 												{
													"value" : 1.0
												}
,
												"spk29_el" : 												{
													"value" : 0.0
												}
,
												"spk48_d" : 												{
													"value" : 0.0
												}
,
												"spk36_el" : 												{
													"value" : 90.0
												}
,
												"spk14_d" : 												{
													"value" : 0.0
												}
,
												"spk36_az" : 												{
													"value" : 0.0
												}
,
												"spk35_d" : 												{
													"value" : 1.0
												}
,
												"spk14_el" : 												{
													"value" : 0.0
												}
,
												"spk15_az" : 												{
													"value" : 0.0
												}
,
												"spk38_el" : 												{
													"value" : 0.0
												}
,
												"spk7_d" : 												{
													"value" : 1.0
												}
,
												"spk55_el" : 												{
													"value" : 0.0
												}
,
												"spk5_az" : 												{
													"value" : -135.0
												}
,
												"spk23_el" : 												{
													"value" : 0.0
												}
,
												"spk50_el" : 												{
													"value" : 0.0
												}
,
												"spk0_az" : 												{
													"value" : 0.0
												}
,
												"spk57_d" : 												{
													"value" : 0.0
												}
,
												"spk10_az" : 												{
													"value" : 180.0
												}
,
												"spk34_el" : 												{
													"value" : 43.0
												}
,
												"spk28_d" : 												{
													"value" : 0.0
												}
,
												"spk57_az" : 												{
													"value" : 0.0
												}
,
												"spk15_el" : 												{
													"value" : 0.0
												}
,
												"spk52_el" : 												{
													"value" : 0.0
												}
,
												"spk2_az" : 												{
													"value" : 90.0
												}
,
												"spk62_az" : 												{
													"value" : 0.0
												}
,
												"spk20_el" : 												{
													"value" : 0.0
												}
,
												"spk12_az" : 												{
													"value" : 0.0
												}
,
												"spk21_el" : 												{
													"value" : 0.0
												}
,
												"spk29_az" : 												{
													"value" : 0.0
												}
,
												"spk53_d" : 												{
													"value" : 0.0
												}
,
												"spk13_az" : 												{
													"value" : 0.0
												}
,
												"spk46_d" : 												{
													"value" : 0.0
												}
,
												"spk46_el" : 												{
													"value" : 0.0
												}
,
												"spk12_d" : 												{
													"value" : 1.0
												}
,
												"spk0_el" : 												{
													"value" : 0.0
												}
,
												"spk59_el" : 												{
													"value" : 0.0
												}
,
												"spk63_az" : 												{
													"value" : 0.0
												}
,
												"spk37_d" : 												{
													"value" : 0.0
												}
,
												"spk9_az" : 												{
													"value" : 90.0
												}
,
												"spk54_el" : 												{
													"value" : 0.0
												}
,
												"spk4_az" : 												{
													"value" : 180.0
												}
,
												"spk56_el" : 												{
													"value" : 0.0
												}
,
												"spk6_az" : 												{
													"value" : -90.0
												}
,
												"spk51_az" : 												{
													"value" : 0.0
												}
,
												"spk19_d" : 												{
													"value" : 0.0
												}
,
												"spk62_d" : 												{
													"value" : 0.0
												}
,
												"spk1_d" : 												{
													"value" : 1.0
												}
,
												"spk51_el" : 												{
													"value" : 0.0
												}
,
												"spk1_az" : 												{
													"value" : 45.0
												}

											}
,
											"scrivi_diffusori" : 											{

											}
,
											"aleatorio" : [ 												{
													"smooth" : 													{
														"value" : 0.5
													}
,
													"__sps" : 													{
														"scalespeed" : 														{

														}
,
														"scalespeed[1]" : 														{

														}
,
														"inc" : 														{

														}

													}
,
													"velMax" : 													{
														"value" : 4431.876900000000205
													}
,
													"velMin" : 													{
														"value" : 200.0
													}
,
													"active" : 													{
														"value" : 0.0
													}

												}
 ],
											"subset_manager" : 											{

											}
,
											"memoria_spk" : 											{

											}
,
											"subset_params" : 											{
												"grp_spk49" : 												{
													"value" : 0.0
												}
,
												"grp_spk39" : 												{
													"value" : 0.0
												}
,
												"grp_spk38" : 												{
													"value" : 0.0
												}
,
												"grp_spk33" : 												{
													"value" : 0.0
												}
,
												"grp_spk34" : 												{
													"value" : 0.0
												}
,
												"grp_spk35" : 												{
													"value" : 0.0
												}
,
												"grp_spk36" : 												{
													"value" : 0.0
												}
,
												"grp_spk32" : 												{
													"value" : 0.0
												}
,
												"grp_spk47" : 												{
													"value" : 0.0
												}
,
												"grp_spk56" : 												{
													"value" : 0.0
												}
,
												"grp_spk46" : 												{
													"value" : 0.0
												}
,
												"grp_spk37" : 												{
													"value" : 0.0
												}
,
												"tag9_on" : 												{
													"value" : 0.0
												}
,
												"tag10_on" : 												{
													"value" : 0.0
												}
,
												"tag11_on" : 												{
													"value" : 0.0
												}
,
												"tag12_on" : 												{
													"value" : 0.0
												}
,
												"tag13_on" : 												{
													"value" : 0.0
												}
,
												"tag15_on" : 												{
													"value" : 0.0
												}
,
												"grp_spk24" : 												{
													"value" : 0.0
												}
,
												"grp_spk25" : 												{
													"value" : 0.0
												}
,
												"grp_spk26" : 												{
													"value" : 0.0
												}
,
												"grp_spk27" : 												{
													"value" : 0.0
												}
,
												"grp_spk28" : 												{
													"value" : 0.0
												}
,
												"grp_spk29" : 												{
													"value" : 0.0
												}
,
												"grp_spk30" : 												{
													"value" : 0.0
												}
,
												"grp_spk55" : 												{
													"value" : 0.0
												}
,
												"tag16_on" : 												{
													"value" : 0.0
												}
,
												"tag1_on" : 												{
													"value" : 1.0
												}
,
												"tag3_on" : 												{
													"value" : 0.0
												}
,
												"grp_spk42" : 												{
													"value" : 0.0
												}
,
												"tag6_on" : 												{
													"value" : 0.0
												}
,
												"grp_spk31" : 												{
													"value" : 0.0
												}
,
												"tag7_on" : 												{
													"value" : 0.0
												}
,
												"grp_spk48" : 												{
													"value" : 0.0
												}
,
												"tag8_on" : 												{
													"value" : 0.0
												}
,
												"grp_spk54" : 												{
													"value" : 0.0
												}
,
												"grp_spk9" : 												{
													"value" : 1.0
												}
,
												"grp_spk20" : 												{
													"value" : 0.0
												}
,
												"grp_spk21" : 												{
													"value" : 0.0
												}
,
												"tag4_on" : 												{
													"value" : 0.0
												}
,
												"grp_spk22" : 												{
													"value" : 0.0
												}
,
												"grp_spk23" : 												{
													"value" : 0.0
												}
,
												"grp_spk63" : 												{
													"value" : 0.0
												}
,
												"tag5_on" : 												{
													"value" : 0.0
												}
,
												"grp_spk53" : 												{
													"value" : 0.0
												}
,
												"grp_spk62" : 												{
													"value" : 0.0
												}
,
												"grp_spk52" : 												{
													"value" : 0.0
												}
,
												"grp_spk11" : 												{
													"value" : 1.0
												}
,
												"tag2_on" : 												{
													"value" : 0.0
												}
,
												"tag14_on" : 												{
													"value" : 0.0
												}
,
												"grp_spk5" : 												{
													"value" : 1.0
												}
,
												"grp_spk45" : 												{
													"value" : 0.0
												}
,
												"grp_spk8" : 												{
													"value" : 1.0
												}
,
												"grp_spk12" : 												{
													"value" : 0.0
												}
,
												"grp_spk13" : 												{
													"value" : 0.0
												}
,
												"grp_spk14" : 												{
													"value" : 0.0
												}
,
												"grp_spk57" : 												{
													"value" : 0.0
												}
,
												"grp_spk0" : 												{
													"value" : 1.0
												}
,
												"grp_spk15" : 												{
													"value" : 0.0
												}
,
												"grp_spk51" : 												{
													"value" : 0.0
												}
,
												"grp_spk19" : 												{
													"value" : 0.0
												}
,
												"grp_spk4" : 												{
													"value" : 1.0
												}
,
												"grp_spk41" : 												{
													"value" : 0.0
												}
,
												"grp_spk61" : 												{
													"value" : 0.0
												}
,
												"grp_spk18" : 												{
													"value" : 0.0
												}
,
												"grp_spk40" : 												{
													"value" : 0.0
												}
,
												"grp_spk3" : 												{
													"value" : 1.0
												}
,
												"grp_spk50" : 												{
													"value" : 0.0
												}
,
												"grp_spk10" : 												{
													"value" : 1.0
												}
,
												"grp_spk44" : 												{
													"value" : 0.0
												}
,
												"grp_spk7" : 												{
													"value" : 1.0
												}
,
												"grp_spk17" : 												{
													"value" : 0.0
												}
,
												"grp_spk59" : 												{
													"value" : 0.0
												}
,
												"grp_spk2" : 												{
													"value" : 1.0
												}
,
												"grp_spk60" : 												{
													"value" : 0.0
												}
,
												"grp_spk43" : 												{
													"value" : 0.0
												}
,
												"grp_spk6" : 												{
													"value" : 1.0
												}
,
												"grp_spk16" : 												{
													"value" : 0.0
												}
,
												"grp_spk58" : 												{
													"value" : 0.0
												}
,
												"grp_spk1" : 												{
													"value" : 1.0
												}

											}
,
											"memoria_allra" : 											{

											}
,
											"dummy" : 											{

											}
,
											"testine" : 											{
												"testinaH" : 												{
													"value" : 0.0
												}
,
												"testinaA" : 												{
													"value" : 0.0
												}

											}
,
											"precompute_vbap" : 											{

											}
,
											"perimetro" : [ 												{
													"__sps" : 													{
														"lfo" : [ 															{
																"lfoDepth" : 																{
																	"value" : 0.5
																}
,
																"lfoWave" : 																{
																	"value" : 0.0
																}
,
																"lfoFrequency" : 																{
																	"value" : 1.0
																}

															}
 ],
														"scalespeed" : 														{

														}

													}
,
													"velMax" : 													{
														"value" : 1000.0
													}
,
													"perimetralElevation" : 													{
														"value" : 0.0
													}
,
													"heightMod" : 													{
														"value" : 0.0
													}
,
													"direction" : 													{
														"value" : 1.0
													}
,
													"active" : 													{
														"value" : 0.0
													}

												}
 ],
											"setTestine" : 											{

											}
,
											"memoria_vbap" : 											{

											}
,
											"interp" : 											{
												"factorTrasferimento" : 												{
													"value" : 1.0
												}
,
												"msTrasferimento" : 												{
													"value" : 0.0
												}

											}
,
											"sub" : 											{
												"sub_chan" : 												{
													"value" : 0.0
												}
,
												"sub_send" : 												{
													"value" : 1.0
												}

											}
,
											"suboff" : 											{

											}

										}
,
										"renderer/spkDecay" : 										{
											"value" : 5.0
										}
,
										"test_zones/z4max" : 										{
											"value" : 0.0
										}
,
										"test_zones/z4min" : 										{
											"value" : 0.0
										}
,
										"test_zones/z3elmax" : 										{
											"value" : 0.0
										}
,
										"test_zones/z3min" : 										{
											"value" : 0.0
										}
,
										"scalespeed" : 										{
											"value" : 1.0
										}
,
										"test_zones/z2max" : 										{
											"value" : 0.0
										}
,
										"renderer/inphase" : 										{
											"value" : 0.0
										}
,
										"test_zones/z2min" : 										{
											"value" : 0.0
										}
,
										"test_zones/thrdeg" : 										{
											"value" : 30.0
										}
,
										"test_zones/z7elmax" : 										{
											"value" : 0.0
										}
,
										"test_zones/z8elmax" : 										{
											"value" : 0.0
										}
,
										"test_zones/z7elmin" : 										{
											"value" : 0.0
										}
,
										"test_zones/z6elmin" : 										{
											"value" : 0.0
										}
,
										"test_zones/z1min" : 										{
											"value" : 0.0
										}
,
										"renderer/sphmode" : 										{
											"value" : 0.0
										}
,
										"test_zones/z4elmin" : 										{
											"value" : 0.0
										}
,
										"renderer/reach" : 										{
											"value" : 0.0
										}
,
										"test_zones/z4elmax" : 										{
											"value" : 0.0
										}
,
										"renderer/spread" : 										{
											"value" : 0.0
										}
,
										"renderer/hoaord" : 										{
											"value" : 7.0
										}
,
										"test_zones/z7wgt" : 										{
											"value" : 1.0
										}
,
										"renderer/stmode" : 										{
											"value" : 0.0
										}
,
										"test_zones/z6min" : 										{
											"value" : 0.0
										}
,
										"renderer/shape" : 										{
											"value" : 1.0
										}
,
										"test_zones/z3max" : 										{
											"value" : 0.0
										}
,
										"renderer/algo" : 										{
											"value" : 1.0
										}

									}
,
									"fileref" : 									{
										"name" : "untitled",
										"filename" : "untitled_20260706_1.maxsnap",
										"filepath" : "~/Desktop/Temporaneo/Dottorato2025/Spat-TR_2/RNBO_dev/RNBO_DEV/Globo/data",
										"filepos" : -1,
										"snapshotfileid" : "c8d690286a07252bc060064be1eb6201"
									}

								}
 ]
						}

					}
,
					"text" : "rnbo~ main",
					"varname" : "rnbo~"
				}

			}
, 			{
				"box" : 				{
					"disablefind" : 0,
					"id" : "obj-320",
					"maxclass" : "jweb",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 371.0, 78.0, 653.0, 387.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 19.0, 106.0, 708.0, 387.0 ],
					"rendermode" : 0,
					"url" : "file:///Users/pierpaoloovarini/Desktop/Temporaneo/Dottorato2025/Spat-TR_2/smov2/ui/index.html"
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.231372549019608, 0.12156862745098, 0.407843137254902, 0.611764705882353 ],
					"id" : "obj-338",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 666.0, 2528.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2274.999978303909302, 510.681815147399902, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.231372549019608, 0.12156862745098, 0.407843137254902, 0.611764705882353 ],
					"id" : "obj-337",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 302.0, 2331.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1920.454527139663696, 312.954544305801392, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.231372549019608, 0.12156862745098, 0.407843137254902, 0.611764705882353 ],
					"id" : "obj-336",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 405.0, 2606.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2027.272707939147949, 606.136359691619873, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.231372549019608, 0.12156862745098, 0.407843137254902, 0.611764705882353 ],
					"id" : "obj-335",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 302.0, 2528.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 1920.454527139663696, 510.681815147399902, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.231372549019608, 0.12156862745098, 0.407843137254902, 0.611764705882353 ],
					"id" : "obj-334",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 549.0, 2612.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2156.818161249160767, 606.136359691619873, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.231372549019608, 0.12156862745098, 0.407843137254902, 0.611764705882353 ],
					"id" : "obj-333",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 661.0, 2331.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2274.999978303909302, 312.954544305801392, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.231372549019608, 0.12156862745098, 0.407843137254902, 0.611764705882353 ],
					"id" : "obj-332",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 557.0, 2280.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2156.818161249160767, 217.499999761581421, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"bgcolor" : [ 0.231372549019608, 0.12156862745098, 0.407843137254902, 0.611764705882353 ],
					"id" : "obj-331",
					"maxclass" : "meter~",
					"numinlets" : 1,
					"numoutlets" : 1,
					"outlettype" : [ "float" ],
					"patching_rect" : [ 405.0, 2280.0, 42.0, 58.0 ],
					"presentation" : 1,
					"presentation_rect" : [ 2027.272707939147949, 217.499999761581421, 18.0, 58.0 ]
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-390",
					"maxclass" : "newobj",
					"numinlets" : 3,
					"numoutlets" : 3,
					"outlettype" : [ "", "", "" ],
					"patching_rect" : [ 371.0, 481.0, 160.0, 22.0 ],
					"text" : "route url title"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-391",
					"maxclass" : "newobj",
					"numinlets" : 1,
					"numoutlets" : 0,
					"patching_rect" : [ 512.0, 568.0, 100.0, 22.0 ],
					"text" : "print GLOBO"
				}

			}
, 			{
				"box" : 				{
					"id" : "obj-392",
					"maxclass" : "message",
					"numinlets" : 2,
					"numoutlets" : 1,
					"outlettype" : [ "" ],
					"patching_rect" : [ 649.0, 45.0, 193.0, 22.0 ],
					"text" : "url http://127.0.0.1:5501/index.html"
				}

			}
 ],
		"lines" : [ 			{
				"patchline" : 				{
					"destination" : [ "obj-199", 0 ],
					"source" : [ "obj-10", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-39", 0 ],
					"source" : [ "obj-14", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-320", 0 ],
					"source" : [ "obj-15", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-320", 0 ],
					"source" : [ "obj-16", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-16", 0 ],
					"source" : [ "obj-17", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-320", 0 ],
					"source" : [ "obj-19", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 1 ],
					"midpoints" : [ 151.25, 501.0, 342.0, 501.0, 342.0, 561.0, 555.0, 561.0, 555.0, 618.0, 570.5, 618.0 ],
					"source" : [ "obj-198", 1 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 0 ],
					"midpoints" : [ 118.5, 501.0, 198.0, 501.0, 198.0, 630.0, 291.5, 630.0 ],
					"source" : [ "obj-198", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 0 ],
					"midpoints" : [ 80.5, 630.0, 291.5, 630.0 ],
					"source" : [ "obj-199", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-223", 1 ],
					"source" : [ "obj-202", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 1 ],
					"midpoints" : [ 221.5, 666.0, 591.0, 666.0, 591.0, 630.0, 570.5, 630.0 ],
					"source" : [ "obj-210", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-210", 0 ],
					"source" : [ "obj-218", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-202", 0 ],
					"source" : [ "obj-221", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-17", 0 ],
					"source" : [ "obj-23", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-22", 0 ],
					"source" : [ "obj-24", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-35", 0 ],
					"source" : [ "obj-28", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-14", 0 ],
					"source" : [ "obj-3", 1 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-1", 0 ],
					"source" : [ "obj-31", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-390", 0 ],
					"source" : [ "obj-320", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-320", 0 ],
					"source" : [ "obj-322", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-320", 0 ],
					"source" : [ "obj-33", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-13", 1 ],
					"order" : 0,
					"source" : [ "obj-35", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 0 ],
					"order" : 1,
					"source" : [ "obj-35", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-3", 0 ],
					"source" : [ "obj-37", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-33", 0 ],
					"source" : [ "obj-39", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-28", 0 ],
					"order" : 0,
					"source" : [ "obj-390", 2 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-391", 0 ],
					"order" : 1,
					"source" : [ "obj-390", 2 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-320", 0 ],
					"midpoints" : [ 658.5, 509.0, 356.0, 509.0, 356.0, 77.0, 380.5, 77.0 ],
					"source" : [ "obj-392", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 0 ],
					"source" : [ "obj-4", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-11", 0 ],
					"midpoints" : [ 342.227272727272748, 1146.0, 393.0, 1146.0, 393.0, 1233.0, 525.0, 1233.0, 525.0, 1761.0, 498.0, 1761.0, 498.0, 1806.0, 480.0, 1806.0, 480.0, 1851.0, 453.5, 1851.0 ],
					"order" : 0,
					"source" : [ "obj-5", 12 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-125", 0 ],
					"midpoints" : [ 308.409090909090935, 987.0, 393.0, 987.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 384.0, 1851.0, 384.0, 1905.0, 441.0, 1905.0, 441.0, 1935.0, 448.5, 1935.0 ],
					"order" : 1,
					"source" : [ "obj-5", 4 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-126", 0 ],
					"midpoints" : [ 312.636363636363626, 1002.0, 393.0, 1002.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 378.0, 1851.0, 378.0, 1941.0, 368.5, 1941.0 ],
					"order" : 1,
					"source" : [ "obj-5", 5 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-127", 0 ],
					"midpoints" : [ 316.863636363636374, 1002.0, 393.0, 1002.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 333.5, 1851.0 ],
					"order" : 1,
					"source" : [ "obj-5", 6 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-128", 0 ],
					"midpoints" : [ 321.090909090909122, 1002.0, 393.0, 1002.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1761.0, 376.5, 1761.0 ],
					"order" : 1,
					"source" : [ "obj-5", 7 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-18", 0 ],
					"midpoints" : [ 338.0, 1146.0, 393.0, 1146.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 384.0, 1851.0, 384.0, 1905.0, 403.5, 1905.0 ],
					"order" : 0,
					"source" : [ "obj-5", 11 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-20", 0 ],
					"midpoints" : [ 354.909090909090878, 1143.0, 393.0, 1143.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 311.5, 1851.0 ],
					"order" : 0,
					"source" : [ "obj-5", 15 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-200", 0 ],
					"midpoints" : [ 308.409090909090935, 987.0, 633.0, 987.0, 633.0, 2247.0, 746.5, 2247.0 ],
					"order" : 0,
					"source" : [ "obj-5", 4 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-204", 0 ],
					"midpoints" : [ 312.636363636363626, 1002.0, 633.0, 1002.0, 633.0, 2247.0, 821.5, 2247.0 ],
					"order" : 0,
					"source" : [ "obj-5", 5 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-206", 0 ],
					"midpoints" : [ 350.681818181818187, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 264.0, 1851.0, 264.0, 2316.0, 236.5, 2316.0 ],
					"order" : 0,
					"source" : [ "obj-5", 14 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-209", 0 ],
					"midpoints" : [ 346.454545454545439, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 279.0, 1851.0, 279.0, 2409.0, 170.5, 2409.0 ],
					"order" : 0,
					"source" : [ "obj-5", 13 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-214", 0 ],
					"midpoints" : [ 342.227272727272748, 1146.0, 393.0, 1146.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 279.0, 1851.0, 279.0, 2514.0, 236.5, 2514.0 ],
					"order" : 1,
					"source" : [ "obj-5", 12 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-29", 0 ],
					"midpoints" : [ 295.727272727272748, 987.0, 573.0, 987.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2106.0, 488.5, 2106.0 ],
					"order" : 1,
					"source" : [ "obj-5", 1 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-309", 0 ],
					"midpoints" : [ 316.863636363636374, 1002.0, 633.0, 1002.0, 633.0, 2247.0, 723.0, 2247.0, 723.0, 2514.0, 746.5, 2514.0 ],
					"order" : 0,
					"source" : [ "obj-5", 6 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-314", 0 ],
					"midpoints" : [ 321.090909090909122, 1002.0, 633.0, 1002.0, 633.0, 2391.0, 660.0, 2391.0, 660.0, 2598.0, 656.5, 2598.0 ],
					"order" : 0,
					"source" : [ "obj-5", 7 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-316", 0 ],
					"midpoints" : [ 329.545454545454561, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 531.0, 2181.0, 531.0, 2742.0, 488.5, 2742.0 ],
					"order" : 1,
					"source" : [ "obj-5", 9 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-318", 0 ],
					"midpoints" : [ 338.0, 1146.0, 393.0, 1146.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 288.0, 1851.0, 288.0, 2598.0, 311.5, 2598.0 ],
					"order" : 1,
					"source" : [ "obj-5", 11 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-321", 0 ],
					"midpoints" : [ 291.5, 987.0, 393.0, 987.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 309.0, 1851.0, 309.0, 2181.0, 414.5, 2181.0 ],
					"order" : 1,
					"source" : [ "obj-5", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-323", 0 ],
					"midpoints" : [ 333.772727272727252, 1146.0, 393.0, 1146.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 288.0, 1851.0, 288.0, 2682.0, 414.5, 2682.0 ],
					"order" : 1,
					"source" : [ "obj-5", 10 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-326", 0 ],
					"midpoints" : [ 325.318181818181813, 1002.0, 573.0, 1002.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 534.0, 2181.0, 534.0, 2682.0, 566.5, 2682.0 ],
					"order" : 0,
					"source" : [ "obj-5", 8 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-328", 0 ],
					"midpoints" : [ 299.954545454545439, 987.0, 573.0, 987.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 566.5, 2181.0 ],
					"order" : 1,
					"source" : [ "obj-5", 2 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-331", 0 ],
					"midpoints" : [ 359.136363636363626, 1143.0, 393.0, 1143.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 309.0, 1851.0, 309.0, 2247.0, 390.0, 2247.0, 390.0, 2265.0, 414.5, 2265.0 ],
					"order" : 0,
					"source" : [ "obj-5", 16 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-332", 0 ],
					"midpoints" : [ 363.363636363636374, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 543.0, 2181.0, 543.0, 2265.0, 566.5, 2265.0 ],
					"order" : 0,
					"source" : [ "obj-5", 17 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-333", 0 ],
					"midpoints" : [ 367.590909090909122, 1143.0, 633.0, 1143.0, 633.0, 2325.0, 670.5, 2325.0 ],
					"order" : 0,
					"source" : [ "obj-5", 18 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-334", 0 ],
					"midpoints" : [ 376.045454545454561, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 534.0, 2181.0, 534.0, 2607.0, 558.5, 2607.0 ],
					"order" : 0,
					"source" : [ "obj-5", 20 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-335", 0 ],
					"midpoints" : [ 384.5, 1143.0, 393.0, 1143.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 288.0, 1851.0, 288.0, 2514.0, 311.5, 2514.0 ],
					"order" : 0,
					"source" : [ "obj-5", 22 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-336", 0 ],
					"midpoints" : [ 380.272727272727252, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2106.0, 459.0, 2106.0, 459.0, 2601.0, 414.5, 2601.0 ],
					"order" : 0,
					"source" : [ "obj-5", 21 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-337", 0 ],
					"midpoints" : [ 388.727272727272748, 1143.0, 393.0, 1143.0, 393.0, 1233.0, 411.0, 1233.0, 411.0, 1329.0, 342.0, 1329.0, 342.0, 1851.0, 288.0, 1851.0, 288.0, 2328.0, 311.5, 2328.0 ],
					"order" : 0,
					"source" : [ "obj-5", 23 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-338", 0 ],
					"midpoints" : [ 371.818181818181813, 1143.0, 633.0, 1143.0, 633.0, 2391.0, 660.0, 2391.0, 660.0, 2514.0, 675.5, 2514.0 ],
					"order" : 0,
					"source" : [ "obj-5", 19 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-339", 0 ],
					"midpoints" : [ 405.636363636363626, 1143.0, 633.0, 1143.0, 633.0, 2391.0, 660.0, 2391.0, 660.0, 2484.0, 615.5, 2484.0 ],
					"order" : 0,
					"source" : [ "obj-5", 27 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-340", 0 ],
					"midpoints" : [ 422.545454545454504, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2106.0, 361.5, 2106.0 ],
					"order" : 0,
					"source" : [ "obj-5", 31 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-341", 0 ],
					"midpoints" : [ 414.090909090909122, 1596.0, 414.5, 1596.0 ],
					"order" : 0,
					"source" : [ "obj-5", 29 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-342", 0 ],
					"midpoints" : [ 418.318181818181813, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2106.0, 459.0, 2106.0, 459.0, 2472.0, 362.5, 2472.0 ],
					"order" : 0,
					"source" : [ "obj-5", 30 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-343", 0 ],
					"midpoints" : [ 409.863636363636374, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 534.0, 2181.0, 534.0, 2538.0, 558.5, 2538.0 ],
					"order" : 0,
					"source" : [ "obj-5", 28 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-344", 0 ],
					"midpoints" : [ 401.409090909090878, 1143.0, 627.0, 1143.0, 627.0, 2391.0, 615.5, 2391.0 ],
					"order" : 0,
					"source" : [ "obj-5", 26 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-345", 0 ],
					"midpoints" : [ 397.181818181818187, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 543.0, 2181.0, 543.0, 2343.0, 566.5, 2343.0 ],
					"order" : 0,
					"source" : [ "obj-5", 25 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-346", 0 ],
					"midpoints" : [ 392.954545454545439, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2106.0, 459.0, 2106.0, 459.0, 2343.0, 414.5, 2343.0 ],
					"order" : 0,
					"source" : [ "obj-5", 24 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-347", 0 ],
					"midpoints" : [ 426.772727272727252, 1530.5, 414.5, 1530.5 ],
					"order" : 0,
					"source" : [ "obj-5", 32 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-348", 0 ],
					"midpoints" : [ 439.454545454545496, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2106.0, 459.0, 2106.0, 459.0, 2472.0, 414.5, 2472.0 ],
					"order" : 0,
					"source" : [ "obj-5", 35 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-349", 0 ],
					"midpoints" : [ 435.227272727272748, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 534.0, 2181.0, 534.0, 2472.0, 558.5, 2472.0 ],
					"order" : 0,
					"source" : [ "obj-5", 34 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-350", 0 ],
					"midpoints" : [ 431.0, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 543.0, 2181.0, 543.0, 2403.0, 558.5, 2403.0 ],
					"order" : 0,
					"source" : [ "obj-5", 33 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-351", 0 ],
					"midpoints" : [ 443.681818181818187, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 558.0, 1851.0, 558.0, 1941.0, 576.0, 1941.0, 576.0, 2181.0, 531.0, 2181.0, 531.0, 2433.0, 488.5, 2433.0 ],
					"order" : 0,
					"source" : [ "obj-5", 36 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 37 ],
					"source" : [ "obj-5", 37 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 36 ],
					"order" : 1,
					"source" : [ "obj-5", 36 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 35 ],
					"order" : 1,
					"source" : [ "obj-5", 35 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 34 ],
					"order" : 1,
					"source" : [ "obj-5", 34 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 33 ],
					"order" : 1,
					"source" : [ "obj-5", 33 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 32 ],
					"order" : 1,
					"source" : [ "obj-5", 32 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 31 ],
					"order" : 1,
					"source" : [ "obj-5", 31 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 30 ],
					"order" : 1,
					"source" : [ "obj-5", 30 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 29 ],
					"order" : 1,
					"source" : [ "obj-5", 29 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 28 ],
					"order" : 1,
					"source" : [ "obj-5", 28 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 27 ],
					"order" : 1,
					"source" : [ "obj-5", 27 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 26 ],
					"order" : 1,
					"source" : [ "obj-5", 26 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 25 ],
					"order" : 1,
					"source" : [ "obj-5", 25 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 24 ],
					"order" : 1,
					"source" : [ "obj-5", 24 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 23 ],
					"order" : 1,
					"source" : [ "obj-5", 23 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 22 ],
					"order" : 1,
					"source" : [ "obj-5", 22 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 21 ],
					"order" : 1,
					"source" : [ "obj-5", 21 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 20 ],
					"order" : 1,
					"source" : [ "obj-5", 20 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 19 ],
					"order" : 1,
					"source" : [ "obj-5", 19 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 18 ],
					"order" : 1,
					"source" : [ "obj-5", 18 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 17 ],
					"order" : 1,
					"source" : [ "obj-5", 17 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 16 ],
					"order" : 1,
					"source" : [ "obj-5", 16 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 15 ],
					"order" : 1,
					"source" : [ "obj-5", 15 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 14 ],
					"order" : 1,
					"source" : [ "obj-5", 14 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 13 ],
					"order" : 1,
					"source" : [ "obj-5", 13 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 12 ],
					"order" : 2,
					"source" : [ "obj-5", 12 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 11 ],
					"order" : 2,
					"source" : [ "obj-5", 11 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 10 ],
					"order" : 2,
					"source" : [ "obj-5", 10 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 9 ],
					"order" : 2,
					"source" : [ "obj-5", 9 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 8 ],
					"order" : 2,
					"source" : [ "obj-5", 8 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 7 ],
					"order" : 2,
					"source" : [ "obj-5", 7 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 6 ],
					"order" : 2,
					"source" : [ "obj-5", 6 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 5 ],
					"order" : 2,
					"source" : [ "obj-5", 5 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 4 ],
					"order" : 2,
					"source" : [ "obj-5", 4 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 3 ],
					"order" : 2,
					"source" : [ "obj-5", 3 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 2 ],
					"order" : 2,
					"source" : [ "obj-5", 2 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 1 ],
					"order" : 2,
					"source" : [ "obj-5", 1 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-359", 0 ],
					"order" : 2,
					"source" : [ "obj-5", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-54", 0 ],
					"midpoints" : [ 333.772727272727252, 1143.0, 573.0, 1143.0, 573.0, 1851.0, 546.0, 1851.0, 546.0, 1905.0, 503.5, 1905.0 ],
					"order" : 0,
					"source" : [ "obj-5", 10 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-62", 0 ],
					"midpoints" : [ 329.545454545454561, 1146.0, 393.0, 1146.0, 393.0, 1233.0, 525.0, 1233.0, 525.0, 1761.0, 503.5, 1761.0 ],
					"order" : 0,
					"source" : [ "obj-5", 9 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-82", 0 ],
					"midpoints" : [ 291.5, 987.0, 393.0, 987.0, 393.0, 1233.0, 525.0, 1233.0, 525.0, 1725.0, 453.5, 1725.0 ],
					"order" : 0,
					"source" : [ "obj-5", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-83", 0 ],
					"midpoints" : [ 295.727272727272748, 987.0, 393.0, 987.0, 393.0, 1233.0, 529.5, 1233.0 ],
					"order" : 0,
					"source" : [ "obj-5", 1 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-84", 0 ],
					"midpoints" : [ 299.954545454545439, 987.0, 582.5, 987.0 ],
					"order" : 0,
					"source" : [ "obj-5", 2 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-85", 0 ],
					"midpoints" : [ 304.181818181818187, 987.0, 573.0, 987.0, 573.0, 1851.0, 546.0, 1851.0, 546.0, 1950.0, 533.5, 1950.0 ],
					"order" : 1,
					"source" : [ "obj-5", 3 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-86", 0 ],
					"midpoints" : [ 325.318181818181813, 1002.0, 393.0, 1002.0, 393.0, 1233.0, 525.0, 1233.0, 525.0, 1725.0, 420.0, 1725.0, 420.0, 1806.0, 406.5, 1806.0 ],
					"order" : 1,
					"source" : [ "obj-5", 8 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-96", 0 ],
					"midpoints" : [ 304.181818181818187, 987.0, 633.0, 987.0, 633.0, 2247.0, 656.5, 2247.0 ],
					"order" : 0,
					"source" : [ "obj-5", 3 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 1 ],
					"midpoints" : [ 68.5, 501.0, 342.0, 501.0, 342.0, 561.0, 555.0, 561.0, 555.0, 618.0, 570.5, 618.0 ],
					"source" : [ "obj-59", 1 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 0 ],
					"midpoints" : [ 32.5, 630.0, 291.5, 630.0 ],
					"source" : [ "obj-59", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-2", 0 ],
					"source" : [ "obj-6", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-8", 0 ],
					"source" : [ "obj-7", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-5", 0 ],
					"midpoints" : [ 582.5, 1926.0, 558.0, 1926.0, 558.0, 1842.0, 573.0, 1842.0, 573.0, 666.0, 345.0, 666.0, 345.0, 627.0, 291.5, 627.0 ],
					"source" : [ "obj-84", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-31", 0 ],
					"order" : 2,
					"source" : [ "obj-9", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-6", 0 ],
					"order" : 1,
					"source" : [ "obj-9", 0 ]
				}

			}
, 			{
				"patchline" : 				{
					"destination" : [ "obj-7", 0 ],
					"order" : 0,
					"source" : [ "obj-9", 0 ]
				}

			}
 ],
		"parameters" : 		{
			"obj-5" : [ "rnbo~", "rnbo~", 0 ],
			"parameterbanks" : 			{
				"0" : 				{
					"index" : 0,
					"name" : "",
					"parameters" : [ "-", "-", "-", "-", "-", "-", "-", "-" ],
					"buttons" : [ "-", "-", "-", "-", "-", "-", "-", "-" ]
				}

			}
,
			"inherited_shortname" : 1
		}
,
		"dependency_cache" : [ 			{
				"name" : "drumLoop.aif",
				"bootpath" : "~/Desktop/Temporaneo/Dottorato2025/Spat-TR_2/smov2/max/media",
				"patcherrelativepath" : "../media",
				"type" : "AIFF",
				"implicit" : 1
			}
, 			{
				"name" : "main.rnbopat",
				"bootpath" : "~/Desktop/Temporaneo/Dottorato2025/Spat-TR_2/smov2/max/patchers",
				"patcherrelativepath" : ".",
				"type" : "RBOP",
				"implicit" : 1
			}
, 			{
				"name" : "untitled_20260706_1.maxsnap",
				"bootpath" : "~/Desktop/Temporaneo/Dottorato2025/Spat-TR_2/RNBO_dev/RNBO_DEV/Globo/data",
				"patcherrelativepath" : "../../../RNBO_dev/RNBO_DEV/Globo/data",
				"type" : "mx@s",
				"implicit" : 1
			}
 ],
		"autosave" : 0
	}

}
