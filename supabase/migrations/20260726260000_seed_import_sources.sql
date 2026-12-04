-- One starter scrape source per live country.
--
-- frequency 'off' on every row: a schedule is money (~$1 per 100 profiles), so
-- it is always an explicit choice made in the admin, never something that
-- starts running because a migration was applied.
--
-- Keywords are country name + demonym + two largest cities, because the actor
-- has no geo filter — its input schema offers searchMode, keywords and
-- engagement thresholds only. These are a starting point to tune per market,
-- not a finished targeting strategy.

insert into public.import_sources (site_id, label, keywords, max_results, frequency)
values
 ('gr','Greece — country + cities', array['greek','greece','athens','thessaloniki'],100,'off'),
 ('gb','UK — country + cities',     array['british','uk','london','manchester'],100,'off'),
 ('de','Germany — country + cities',array['german','deutschland','berlin','munich'],100,'off'),
 ('hr','Croatia — country + cities',array['croatian','hrvatska','zagreb','split'],100,'off'),
 ('it','Italy — country + cities',  array['italian','italia','milano','roma'],100,'off'),
 ('cz','Czechia — country + cities',array['czech','praha','prague','brno'],100,'off'),
 ('es','Spain — country + cities',  array['spanish','espana','madrid','barcelona'],100,'off'),
 ('ie','Ireland — country + cities',array['irish','ireland','dublin','cork'],100,'off'),
 ('at','Austria — country + cities',array['austrian','osterreich','wien','graz'],100,'off'),
 ('ch','Switzerland — country + cities',array['swiss','schweiz','zurich','geneva'],100,'off'),
 ('sct','Scotland — country + cities',array['scottish','scotland','glasgow','edinburgh'],100,'off'),
 ('mx','Mexico — country + cities', array['mexican','mexico','cdmx','guadalajara'],100,'off'),
 ('ba','Bosnia — country + cities', array['bosnian','bosna','sarajevo','banja luka'],100,'off'),
 ('pl','Poland — country + cities', array['polish','polska','warszawa','krakow'],100,'off'),
 ('nl','Netherlands — country + cities',array['dutch','nederland','amsterdam','rotterdam'],100,'off'),
 ('fr','France — country + cities', array['french','france','paris','lyon'],100,'off'),
 ('fi','Finland — country + cities',array['finnish','suomi','helsinki','tampere'],100,'off'),
 ('pt','Portugal — country + cities',array['portuguese','portugal','lisboa','porto'],100,'off'),
 ('dk','Denmark — country + cities',array['danish','danmark','kobenhavn','aarhus'],100,'off')
on conflict do nothing;
